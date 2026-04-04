import { Course, Resource, Result, FAQ } from './types';

export const COURSES: Course[] = [
  {
    id: 'science-mastery',
    title: 'Science Mastery',
    description: 'Physics, Chemistry & Biology with practical conceptual clarity.',
    grades: 'Grades 9 & 10',
    duration: '150+ Hours',
    features: ['Study Kit Inc.', 'Weekly Tests', 'Doubt Sessions'],
    price: '₹4,999',
    category: 'foundational',
    icon: 'Beaker'
  },
  {
    id: 'mathematics-pro',
    title: 'Mathematics Pro',
    description: 'Master arithmetic, algebra, and geometry with shortcut techniques.',
    grades: 'Grades 9 & 10',
    duration: '120+ Hours',
    features: ['1:1 Doubt Support', 'Practice Sheets', 'Mock Exams'],
    price: '₹3,999',
    category: 'foundational',
    icon: 'Calculator'
  },
  {
    id: 'advanced-science',
    title: 'Advanced Science Track',
    description: 'In-depth Physics & Chemistry for Boards + Entrances.',
    grades: 'Grades 11 & 12',
    duration: '200+ Hours',
    features: ['Entrance Focused', 'Lab Sessions', 'Personal Mentorship'],
    price: '₹6,999',
    category: 'advanced',
    icon: 'Zap'
  }
];

export const RESOURCES: Resource[] = [
  { id: '1', title: 'Physics - Electromagnetism Notes', type: 'PDF', size: '4.2 MB', date: '2 days ago', class: 12, url: '#' },
  { id: '2', title: 'Maths - Trigonometry Formulas', type: 'PDF', size: '1.5 MB', date: 'Essential', class: 10, url: '#' },
  { id: '3', title: 'Chemistry - Periodic Table Trends', type: 'PDF', size: '2.8 MB', date: 'Visual Guide', class: 9, url: '#' },
  { id: '4', title: 'Biology - Cell Structure', type: 'PDF', size: '3.1 MB', date: '1 week ago', class: 9, url: '#' },
  { id: '5', title: 'Maths - Calculus Basics', type: 'PDF', size: '5.0 MB', date: 'New', class: 11, url: '#' },
];

export const RESULTS: Result[] = [
  { id: '1', name: 'Rahul Sharma', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop', class: 'Class 12', marks: '98.4%', year: '2024' },
  { id: '2', name: 'Priya Patel', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', class: 'Class 10', marks: '97.2%', year: '2024' },
  { id: '3', name: 'Amit Kumar', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', class: 'Class 12', marks: '96.8%', year: '2024' },
  { id: '4', name: 'Sneha Gupta', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', class: 'Class 10', marks: '95.5%', year: '2024' },
];

export const FAQS: FAQ[] = [
  {
    question: "How do I access the live classes?",
    answer: "Our classes are held physically at our state-of-the-art campus. Once enrolled, you will receive a batch schedule and ID card."
  },
  {
    question: "Are there recorded sessions available?",
    answer: "Yes, for every physical class held, we provide a summary recording for revision purposes on our student portal."
  }
];
