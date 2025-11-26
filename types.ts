import React from 'react';

export interface Destination {
  id: number;
  name: string;
  country: string;
  price: string;
  image: string;
  rating: number;
  duration: string;
}

export interface Review {
  id: number;
  name: string;
  comment: string;
  avatar: string;
  role: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}