export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Priority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in_progress" | "done";
export type GoalStatus = "planned" | "active" | "done";

export interface Database {
  public: {
    Tables: {
      tasks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          priority: Priority;
          due_date: string | null;
          completed: boolean;
          status: TaskStatus;
          tags: string[] | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          priority?: Priority;
          due_date?: string | null;
          completed?: boolean;
          status?: TaskStatus;
          tags?: string[] | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["tasks"]["Insert"]>;
      };
      habits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          color: string;
          icon: string;
          frequency: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          color?: string;
          icon?: string;
          frequency?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["habits"]["Insert"]>;
      };
      habit_logs: {
        Row: {
          id: string;
          habit_id: string;
          completed_at: string;
        };
        Insert: {
          id?: string;
          habit_id: string;
          completed_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["habit_logs"]["Insert"]>;
      };
      weekly_goals: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          progress: number;
          deadline: string | null;
          status: GoalStatus;
          subtasks: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          progress?: number;
          deadline?: string | null;
          status?: GoalStatus;
          subtasks?: Json | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["weekly_goals"]["Insert"]>;
      };
      events: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          start_date: string;
          end_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          start_date: string;
          end_date: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Insert"]>;
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
    };
  };
}

export interface DashboardSnapshot {
  tasksToday: Database["public"]["Tables"]["tasks"]["Row"][];
  allTasks: Database["public"]["Tables"]["tasks"]["Row"][];
  habits: Database["public"]["Tables"]["habits"]["Row"][];
  habitLogs: Database["public"]["Tables"]["habit_logs"]["Row"][];
  goals: Database["public"]["Tables"]["weekly_goals"]["Row"][];
  events: Database["public"]["Tables"]["events"]["Row"][];
  metrics: {
    completedTasksToday: number;
    completedHabitsToday: number;
    weeklyProgress: number;
    currentStreak: number;
  };
}
