export interface Exercise {
  id: string;
  name: string;
  description: string;
}

export interface ExerciseGroup {
  groupName: string;
  instruction: string; // e.g., "elige 2"
  exercises: Exercise[];
}

export interface RoutineDay {
  id: number;
  title: string;
  subtitle?: string;
  type: 'WORKOUT' | 'REST';
  groups?: ExerciseGroup[]; // Only for WORKOUT
  quote?: string; // Only for REST
}