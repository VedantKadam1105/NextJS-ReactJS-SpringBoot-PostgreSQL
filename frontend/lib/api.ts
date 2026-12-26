export const API_URL = "http://localhost:8080/api/tasks";

export type Task = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
};