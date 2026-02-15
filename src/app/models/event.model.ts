/**
 * Event Model
 * Defines the structure of a campus event
 */
export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
}
