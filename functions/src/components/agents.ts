import { AgentAnalysis, MockHorse, TieredAnalysis, ModelWeights } from '../types';

// --- PILLAR AGENTS ---

/**
 * Analyzes horses based on their speed figures relative to the race par.
 */
export class SpeedAgent {
  static analyze(horses: MockHorse[], race_par: number): AgentAnalysis[] {
    return horses.map(horse => {
      if (!horse.past_performances || horse.past_performances.length === 0) {
        return {
          horse_number: horse.number,
          horse_name: horse.name,
          analysis: "First-time starter with no speed figure history.",
          score: 0.5
        };
      }

      const top_fig = Math.max(...horse.past_performances.map(p => p.speed_figure));
      let score = 0.5;
      let analysis = `Top speed figure of ${top_fig} is respectable.`;

      if (top_fig >= race_par) {
        score = 0.9;
        analysis = `Has a top figure (${top_fig}) that meets or exceeds the par for this race level (${race_par}).`;
      } else if (top_fig < race_par - 10) {
        score = 0.2;
        analysis = `Appears slow on figures, with a top of ${top_fig} below the par of ${race_par}.`;
      }

      return { horse_number: horse.number, horse_name: horse.name, analysis, score };
    });
  }
}

/**
 * Analyzes the pace scenario of the race and how it might affect each horse.
 */
export class PaceAgent {
  static analyze(horses: MockHorse[]): { projection: string, analyses: AgentAnalysis[] } {
    const earlySpeedCount = horses.filter(h => h.running_style === 'E' || h.running_style === 'E/P').length;
    let projection = "Expect a moderate, honest pace.";
    let paceType: 'fast' | 'lone' | 'slow' | 'moderate' = 'moderate';

    if (earlySpeedCount >= 3) {
      projection = "Expect a fast, contested early pace.";
      paceType = 'fast';
    } else if (earlySpeedCount === 1) {
      projection = "A lone front-runner could get an easy lead.";
      paceType = 'lone';
    } else if (earlySpeedCount === 0) {
      projection = "Expect a slow, tactical pace.";
      paceType = 'slow';
    }

    const analyses: AgentAnalysis[] = horses.map(horse => {
      let score = 0.5;
      let analysis = `Running style seems neutral for this race shape.`;

      switch (paceType) {
        case 'fast':
          if (horse.running_style === 'S' || horse.running_style === 'P') {
            score = 0.9;
            analysis = `As a closer/stalker, should benefit from the predicted fast pace.`;
          } else {
            score = 0.2;
            analysis = `Risks getting into a destructive speed duel.`;
          }
          break;
        case 'lone':
          if (horse.running_style === 'E' || horse.running_style === 'E/P') {
            score = 1.0;
            analysis = `As the likely lone speed, could be very dangerous if able to control the pace.`;
          } else {
            score = 0.3;
            analysis = `May have trouble catching the lone leader.`;
          }
          break;
        case 'slow':
          if (horse.running_style === 'E' || horse.running_style === 'E/P') {
            score = 0.8;
            analysis = `Should get a favorable forward position in a slowly run race.`;
          } else if (horse.running_style === 'S') {
            score = 0.2;
            analysis = `As a deep closer, may be compromised by a lack of pace to run at.`;
          }
          break;
      }

      return { horse_number: horse.number, horse_name: horse.name, analysis, score };
    });

    return { projection, analyses };
  }
}

/**
 * Analyzes whether a horse is moving up or down in class.
 */
export class ClassAgent {
  static analyze(horses: MockHorse[], raceClassValue: number): AgentAnalysis[] {
    return horses.map(horse => {
      if (horse.past_performances.length === 0) {
        return { horse_number: horse.number, horse_name: horse.name, analysis: "No class history available.", score: 0.5 };
      }
      const lastClassValue = horse.past_performances[0].class_value;
      if (lastClassValue > raceClassValue + 10) {
        return { horse_number: horse.number, horse_name: horse.name, analysis: `Takes a significant drop in class, a powerful handicapping angle.`, score: 1.0 };
      }
      if (lastClassValue < raceClassValue - 10) {
        return { horse_number: horse.number, horse_name: horse.name, analysis: `Steps up in class to face tougher competition.`, score: 0.2 };
      }
      return { horse_number: horse.number, horse_name: horse.name, analysis: `Faces a similar level of competition to last race.`, score: 0.6 };
    });
  }
}
/**
 * Analyzes a horse's recent form cycle, including layoffs and improvements.
 */
export class FormCycleAgent {
    static analyze(horses: MockHorse[]): AgentAnalysis[] {
      return horses.map(horse => {
        if (horse.past_performances.length < 2) {
          return { horse_number: horse.number, horse_name: horse.name, analysis: "Lightly raced with minimal history.", score: 0.5 };
        }
        const daysSinceLast = horse.days_since_last_race;
        const daysBetweenLastTwoRaces = (new Date(horse.past_performances[0].date).getTime() - new Date(horse.past_performances[1].date).getTime()) / (1000 * 3600 * 24);
        if (daysSinceLast < 45 && daysBetweenLastTwoRaces > 60) {
          return { horse_number: horse.number, horse_name: horse.name, analysis: `Making the second start after a long layoff, a classic angle for improvement.`, score: 1.0 };
        }
        const lastFig = horse.past_performances[0].speed_figure;
        const prevFig = horse.past_performances[1].speed_figure;
        if (lastFig > prevFig + 3) {
          return { horse_number: horse.number, horse_name: horse.name, analysis: `Shows sharp improvement and is rounding into top form.`, score: 0.9 };
        }
        return { horse_number: horse.number, horse_name: horse.name, analysis: "Maintains a consistent form cycle.", score: 0.6 };
      });
    }
  }
  
  /**
   * Analyzes signals of trainer intent, like jockey changes and workout patterns.
   */
  export class TrainerIntentAgent {
    static analyze(horses: MockHorse[]): AgentAnalysis[] {
      return horses.map(horse => {
        let score = 0.5;
        let analysis = "Standard preparation.";
        if (horse.workout_pattern === 'bullet') {
          score = 1.0;
          analysis = `Shows peak condition with a 'bullet' workout, the fastest of the day at that distance.`;
        } else if (horse.jockey_change === 'upgrade') {
          score = 0.9;
          analysis = `Signals strong intent with an upgrade to a top-tier jockey.`;
        }
        return { horse_number: horse.number, horse_name: horse.name, analysis, score };
      });
    }
  }
  
  /**
   * Analyzes a horse's previous trip for signs of trouble that could be improved upon.
   */
  export class TripBiasAgent {
    static analyze(horses: MockHorse[]): AgentAnalysis[] {
      return horses.map(horse => {
        const lastTrip = horse.past_performances[0]?.trip_note;
        if (lastTrip && ['wide', 'stumbled', 'checked', 'blocked'].some(note => lastTrip.includes(note))) {
          return { horse_number: horse.number, horse_name: horse.name, analysis: `Had a troubled trip last race (${lastTrip}) and could improve with a clean run.`, score: 0.9 };
        }
        return { horse_number: horse.number, horse_name: horse.name, analysis: "Appears to have had a clean trip in its last race.", score: 0.5 };
      });
    }
  }
  
  
  // --- SYNTHESIS AGENT V2.2 (Build-Fixed) ---
  export class SynthesisAgent {
    static analyze(
      pillarAnalyses: { [agentName: string]: AgentAnalysis[] },
      weights: ModelWeights,
      horses: MockHorse[],
      paceProjection: string
    ): TieredAnalysis[] {
  
      const horseScores: { [horseNumber: number]: { baseScore: number, factors: string[] } } = {};
      
      if (!horses || horses.length === 0) return [];
      horses.forEach(h => {
          horseScores[h.number] = { baseScore: 0, factors: [] };
      });
  
      // 1. Calculate the base score using the linear weighted sum
      for (const agentName in pillarAnalyses) {
          const weight = weights[agentName.toLowerCase() as keyof typeof weights];
          if (!weight) continue;
  
          for (const analysis of pillarAnalyses[agentName]) {
              if (horseScores[analysis.horse_number]) {
                  horseScores[analysis.horse_number].baseScore += analysis.score * weight;
                  if (analysis.score > 0.8) {
                      horseScores[analysis.horse_number].factors.push(agentName);
                  }
              }
          }
      }
  
      // 2. Apply Interaction Multipliers
      return horses.map(horse => {
        let multiplier = 1.0;
        const interactions: string[] = [];
        const baseScore = horseScores[horse.number].baseScore;
  
        if (paceProjection.includes('lone') && horse.running_style.includes('E')) {
          multiplier *= 1.20;
          interactions.push('Lone Speed Advantage');
        }
  
        if (paceProjection.includes('fast') && horse.running_style === 'S') {
          multiplier *= 1.15;
          interactions.push('Helped by Fast Pace');
        }
        
        if (paceProjection.includes('slow') && horse.running_style === 'S') {
          multiplier *= 0.80;
          interactions.push('Hurt by Slow Pace');
        }
  
        const classScore = pillarAnalyses.Class.find(a => a.horse_number === horse.number)?.score;
        const formScore = pillarAnalyses.Form.find(a => a.horse_number === horse.number)?.score;
  
        // --- THIS IS THE FIX ---
        // Check that scores are actual numbers before comparing them.
        if (typeof classScore === 'number' && typeof formScore === 'number' && classScore === 1.0 && formScore >= 0.9) {
            multiplier *= 1.10;
            interactions.push('Sharp Form on Class Drop');
        }
        
        // 3. Calculate Final Score and Tier
        const finalScore = Math.min(100, Math.round(baseScore * 100 * multiplier));
        
        let tier: 'A' | 'B' | 'C';
        if (finalScore >= 80) tier = 'A';
        else if (finalScore >= 60) tier = 'B';
        else tier = 'C';
        
        const summary = `Tier ${tier}. Key strengths: ${horseScores[horse.number].factors.join(', ') || "None"}.`;
  
        return {
            horse_number: horse.number,
            horse_name: horse.name,
            tier,
            confidence_score: finalScore,
            summary,
            interactions,
        };
      });
    }
  }