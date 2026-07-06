import { LucideIcon } from 'lucide-react';

export interface POI {
  id: string;
  title: string;
  category: string;
  icon: LucideIcon;
  x: number;
  y: number;
  distance: string;
  time: string;
}
