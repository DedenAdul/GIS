import { ElementType } from 'react';

export interface POI {
  id: string;
  type: string;
  title: string;
  category: string;
  icon: ElementType;
  x: number;
  y: number;
  distance: string;
  time: string;
  description: string;
  price: string;
  image: string;
  video: string;
}