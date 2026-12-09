export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  owner: string;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EventPayload {
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface EventFormData {
  title: string;
  category: Category | "";
  date: string;
  time: string;
  location: string;
  capacity: string;
  description: string;
  image?: string;
}

export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
