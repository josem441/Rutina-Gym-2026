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

export interface RoutineVariant {
  id: string;
  label: string; // e.g. "GYM" or "CASA"
  groups: ExerciseGroup[];
}

export interface RoutineDay {
  id: number;
  title: string;
  subtitle?: string;
  type: 'WORKOUT' | 'REST';
  groups?: ExerciseGroup[]; // Standard structure
  variants?: RoutineVariant[]; // For days with options (like Day 6)
  quote?: string; // Only for REST
}