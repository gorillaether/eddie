import * as logger from 'firebase-functions/logger';
import { db } from '../firebase';
import { MockRace, MockHorse, PastPerformance, TrackCondition } from '../types';

// --- MOCK DATA CONSTANTS ---
const TRACKS = {
  SA: { name: 'Santa Anita', timezone: 'America/Los_Angeles', bias: 'Favors speed' },
  GP: { name: 'Gulfstream Park', timezone: 'America/New_York', bias: 'Speed-favoring' }
};
const JOCKEYS = {
  top: ['Irad Ortiz Jr.', 'Joel Rosario', 'Flavien Prat'],
  mid: ['Luis Saez', 'Tyler Gaffalione', 'Juan Hernandez']
};
const TRAINERS = ['Bob Baffert', 'Todd Pletcher', 'Chad Brown', 'Steve Asmussen', 'Brad Cox'];
const HORSE_NAMES = ['Thunder Dash', 'Desert Mirage', 'Golden Fox', 'Miami Comet', 'Tidal Wave', 'Ocean Spray'];
const OWNERS = ['Godolphin', 'Juddmonte Farms', 'WinStar Farm', 'Klaravich Stables'];

// --- MOCK DATA GENERATION HELPERS ---
function generateSingleRace(trackCode: string, trackName: string, raceNumber: number, date: Date): MockRace {
  const classLevels = [
    { type: 'claiming' as const, name: 'Claiming $25k', par: 78, value: 25 },
    { type: 'allowance' as const, name: 'Allowance', par: 90, value: 50 },
    { type: 'stakes' as const, name: 'La Brea Stakes', par: 98, value: 100, grade: 'Grade1' as const }
  ];
  const level = classLevels[raceNumber % 3];
  const postTime = new Date(date);
  postTime.setHours(13, 0, 0, 0);
  postTime.setMinutes(postTime.getMinutes() + (raceNumber - 1) * 30);
  return {
    id: `${trackCode}_${date.toISOString().split('T')[0]}_${raceNumber}`, trackCode, trackName, raceNumber,
    postTime: postTime.toISOString(), raceName: level.name, raceClass: level.name, classValue: level.value,
    distance: "7 furlongs", surface: 'dirt', grade: level.grade || null, trackCondition: 'fast',
    fieldSize: 8, purse: `$${level.value * 2000}`, raceType: level.type, ageRestriction: '3yo+'
  };
}

function generatePastPerformances(horseAbility: number, isClassDropper: boolean): PastPerformance[] {
  const ppCount = 4;
  const performances: PastPerformance[] = [];
  let lastRaceDate = new Date();
  for (let i = 0; i < ppCount; i++) {
    lastRaceDate.setDate(lastRaceDate.getDate() - (20 + Math.floor(Math.random() * 15)));
    let currentClassValue = 50;
    let currentClassName = 'Allowance';
    if (isClassDropper && i === 0) {
      currentClassValue = 50;
      currentClassName = 'Allowance';
    } else {
      currentClassValue = 25;
      currentClassName = 'Claiming $25k';
    }
    performances.push({
      date: lastRaceDate.toISOString(), track_code: 'SA', race_class: currentClassName, class_value: currentClassValue,
      condition: 'fast', distance: '6 furlongs', surface: 'dirt',
      speed_figure: horseAbility - (i * 2) + Math.floor(Math.random() * 5),
      finish_position: 1 + i, field_size: 8, trip_note: (i === 0 && Math.random() > 0.7) ? 'stumbled start' : 'clear'
    });
  }
  return performances;
}

function generateMockHorses(race: MockRace): MockHorse[] {
  return Array.from({ length: race.fieldSize }, (_, i) => {
    const horseNumber = i + 1;
    const isClassDropper = race.classValue < 50 && i === 0;
    const baseAbility = (race.racePar || 85) + 5 - (i * 3);
    const past_performances = generatePastPerformances(baseAbility, isClassDropper);
    const runningStyles: MockHorse['running_style'][] = ['E', 'E/P', 'P', 'S'];
    const daysSinceLast = past_performances.length > 0 ? Math.round((new Date().getTime() - new Date(past_performances[0].date).getTime()) / (1000 * 3600 * 24)) : 0;
    return {
      name: `${HORSE_NAMES[Math.floor(Math.random() * HORSE_NAMES.length)]} ${horseNumber}`, number: horseNumber,
      jockey: JOCKEYS.top[i % JOCKEYS.top.length], trainer: TRAINERS[i % TRAINERS.length], owner: OWNERS[i % OWNERS.length],
      morningLineOdds: `${2 + i * 2}-1`, weight: '122', age: 3, sex: 'C', past_performances,
      running_style: runningStyles[i % runningStyles.length], days_since_last_race: daysSinceLast,
      workout_pattern: i < 2 ? 'bullet' : 'maintenance', jockey_change: i === 0 ? 'upgrade' : 'same'
    };
  });
}

function generateTrackConditions(): Record<string, TrackCondition> {
  const conditions: Record<string, TrackCondition> = {};
  Object.keys(TRACKS).forEach(trackCode => {
    const trackInfo = TRACKS[trackCode as keyof typeof TRACKS];
    const rand = Math.random();
    conditions[trackCode] = {
      condition: rand < 0.7 ? 'Fast' : rand < 0.9 ? 'Good' : 'Muddy',
      temp: `${65 + Math.floor(Math.random() * 20)}°F`,
      wind: `${2 + Math.floor(Math.random() * 10)} mph`,
      updated: new Date().toLocaleTimeString('en-US', { timeZone: trackInfo.timezone }),
      bias: trackInfo.bias
    };
  });
  return conditions;
}

function generateEddieInsight(race: MockRace): string {
  return `This ${race.raceClass} at ${race.distance} is a fascinating puzzle. For educational purposes, the key will be analyzing how horses with early speed handle the pace pressure.`;
}

function generateKeyFactors(race: MockRace): string[] {
  const factors = new Set<string>();
  factors.add('Speed Figure Analysis');
  factors.add('Pace Scenario');
  factors.add(`Class level of this ${race.raceType}`);
  return Array.from(factors);
}

export async function getRealRacingData(query: string): Promise<{ races: MockRace[], conditions: any } | null> {
  const lowerQuery = query.toLowerCase();
  const trackCodeMatch = lowerQuery.match(/(sa|gp|cd|bel|dmr|sar)/);
  if (trackCodeMatch) {
    const trackCode = trackCodeMatch[0].toUpperCase();
    try {
      const [racesDoc, conditionsDoc] = await Promise.all([
        db.collection('races').doc('today').get(),
        db.collection('trackConditions').doc('current').get()
      ]);
      const allRaces = racesDoc.exists ? (racesDoc.data()?.races as MockRace[]) : [];
      const trackRaces = allRaces.filter(r => r.trackCode === trackCode);
      const trackConditions = conditionsDoc.exists ? conditionsDoc.data()?.[trackCode] : null;
      return { races: trackRaces, conditions: trackConditions };
    } catch (error) {
      logger.error("Error fetching racing data from Firestore", { error });
      return null;
    }
  }
  return null;
}

export async function runRaceGeneration() {
  const today = new Date();
  const raceCount = 3;
  const races: MockRace[] = [];
  const trackInfo = TRACKS['SA'];
  for (let i = 1; i <= raceCount; i++) {
    const race = generateSingleRace('SA', trackInfo.name, i, today);
    race.horses = generateMockHorses(race);
    race.eddieInsight = generateEddieInsight(race);
    race.keyFactors = generateKeyFactors(race);
    races.push(race);
  }
  const trackConditions = generateTrackConditions();
  const raceDocRef = db.collection('races').doc('today');
  const conditionDocRef = db.collection('trackConditions').doc('current');
  await Promise.all([
    raceDocRef.set({ races: races, lastUpdated: new Date(), dataSource: 'Full Brain Mock System v6.3' }),
    conditionDocRef.set({ ...trackConditions, lastUpdated: new Date(), dataSource: 'Full Brain Mock System v6.3' })
  ]);
  logger.info(`Generated and stored ${races.length} races and current track conditions.`);
}