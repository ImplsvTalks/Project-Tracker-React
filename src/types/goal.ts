export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  due_date: string | null;
  is_active: boolean;
  created_at: string;
}
