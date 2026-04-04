import { ReactNode } from 'react';

export interface Course {
  id: string;
  title: string;
  description: string;
  grades: string;
  duration: string;
  features: string[];
  price: string;
  icon: ReactNode;
  category: 'foundational' | 'advanced' | 'competitive';
}

export interface Resource {
  id: string;
  title: string;
  type: 'PDF' | 'ZIP' | 'DOC';
  size: string;
  date: string;
  class: number;
  url: string;
}

export interface Result {
  id: string;
  name: string;
  image: string;
  class: string;
  marks: string;
  year: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
