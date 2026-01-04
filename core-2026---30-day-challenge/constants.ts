
import { SkillType, Exercise, SkillProgress } from './types';

export const BASE_WORKOUT: Exercise[] = [
  { name: 'Squats', reps: '20 reps', description: 'Classic bodyweight squat, back straight, feet shoulder width.' },
  { name: 'Push-ups', reps: '15 reps', description: 'Chest, shoulders, triceps. Normal or on knees.' },
  { name: 'Lunges', reps: '12 reps per leg', description: 'Step forward, knee just above floor, back straight.' },
  { name: 'V-sit / V-ups', reps: '15 reps', description: 'Core exercise focusing on upper and lower abs.' },
  { name: 'Burpees', reps: '10 reps', description: 'Full-body strength + cardio explosive movement.' },
  { name: 'Bicycle Crunches', reps: '20 reps per side', description: 'Core, rectus abdominis and obliques.' }
];

export const SKILL_DATA: Record<SkillType, { description: string, progress: SkillProgress }> = {
  [SkillType.PUSHUP_MONSTER]: {
    description: 'Goal: 250 push-ups in 30 min. Focus on tempo and volume.',
    progress: {
      week1: '5 sets of 15 reps',
      week2: '5 sets of 20 reps',
      week3: '6 sets of 20 reps',
      week4: '6 sets of 25 reps'
    }
  },
  [SkillType.BURPEE_BEEST]: {
    description: 'Goal: 150 burpees in 30 min. High intensity cardio endurance.',
    progress: {
      week1: '3 sets of 10 reps',
      week2: '3 sets of 12 reps',
      week3: '3 sets of 15 reps',
      week4: '4 sets of 15 reps'
    }
  },
  [SkillType.PLANK_ENDURANCE]: {
    description: 'Goal: 5 minutes continuous plank. Core stability focus.',
    progress: {
      week1: '2 x 60 sec',
      week2: '2 x 75 sec',
      week3: '2 x 90 sec',
      week4: '2 x 120 sec'
    }
  },
  [SkillType.RUN_5KM]: {
    description: 'Goal: 5km run under 25 minutes. Outdoor endurance work.',
    progress: {
      week1: '3 km steady run',
      week2: '4 km tempo',
      week3: '4.5 km tempo',
      week4: '5 km under 25 min'
    }
  },
  [SkillType.HYROX_COMBO]: {
    description: 'Goal: 2x (75 Pushups + 75 Burpees + 75 Squats) in 30 min.',
    progress: {
      week1: '1 round of 25 push-ups, 25 burpees, 25 squats',
      week2: '2 rounds of 25 each',
      week3: '2 rounds of 50 each',
      week4: '2x 75 push-ups, 2x 75 burpees, 2x 75 squats'
    }
  }
};
