import React from 'react';

export interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  detailsTitle?: string;
  detailsContent?: string;
}

export interface PortfolioItem {
  id: number;
  imageUrl: string;
  category: string;
  title: string;
  description: string;
  services: string[];
  images: string[];
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
}