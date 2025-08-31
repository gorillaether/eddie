// This file centralizes all custom type and interface definitions for the application.

// --- Core Racing Interfaces ---

/**
 * Represents the overall structure of a single race card.
 */
export interface MockRace {
    id: string;
    trackCode: string;
    trackName: string;
    raceNumber: number;
    postTime: string;
    raceName: string;
    distance: string;
    surface: 'dirt' | 'turf' | 'synthetic';
    raceClass: string;
    classValue: number;
    grade: 'Grade1' | 'Grade2' | 'Grade3' | 'Listed' | null;
    trackCondition: string;
    fieldSize: number;
    purse: string;
    raceType: 'stakes' | 'allowance' | 'claiming' | 'maiden';
    ageRestriction: string;
    horses?: MockHorse[];
    racePar?: number;
    eddieInsight?: string;
    keyFactors?: string[];
  }
  
  /**
   * Represents a single line in a horse's past performance history.
   */
  export interface PastPerformance {
    date: string;
    track_code: string;
    race_class: string;
    class_value: number;
    condition: 'fast' | 'good' | 'muddy' | 'sloppy' | 'firm' | 'yielding';
    distance: string;
    surface: 'dirt' | 'turf' | 'synthetic';
    speed_figure: number;
    finish_position: number;
    field_size: number;
    trip_note?: string;
  }
  
  /**
   * Represents a single horse in a race.
   */
  export interface MockHorse {
    name: string;
    number: number;
    jockey: string;
    trainer: string;
    owner: string;
    morningLineOdds: string;
    weight: string;
    age: number;
    sex: 'C' | 'F' | 'G';
    past_performances: PastPerformance[];
    running_style: 'E' | 'E/P' | 'P' | 'S';
    days_since_last_race: number;
    workout_pattern: 'bullet' | 'strong' | 'maintenance' | 'none';
    jockey_change: 'upgrade' | 'downgrade' | 'same' | 'first-time';
  }
  
  /**
   * Represents the current conditions at a racetrack.
   */
  export interface TrackCondition {
    condition: string;
    temp: string;
    wind: string;
    updated: string;
    bias: string;
  }
  
  
  // --- System & Agent Interfaces ---
  
  /**
   * The standard output from any of the 6 pillar agents.
   */
  export interface AgentAnalysis {
    horse_number: number;
    horse_name: string;
    analysis: string;
    score: number; // A normalized score from 0.0 to 1.0
  }
  
  /**
   * The output from the Guardrails check.
   */
  export interface GuardRailResult {
    allowed: boolean;
    response?: string;
    reason?: string;
    topic?: string;
  }
  
  /**
   * The weights for the Synthesis Agent, representing a user's analytical model.
   */
  export interface ModelWeights {
    speed: number;
    pace: number;
    class: number;
    form: number;
    trainer: number;
    trip: number;
  }
  
  /**
   * The output of the Synthesis Agent, representing a tiered analysis of the field.
   */
  export interface TieredAnalysis {
    horse_number: number;
    horse_name: string;
    tier: 'A' | 'B' | 'C';
    confidence_score: number; // A score from 0 to 100
    summary: string;
    interactions?: string[]; // UPDATED: Added the interactions field
  }