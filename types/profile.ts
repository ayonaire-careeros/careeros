export interface ProfilePackage {
  title: string;
  description: string;
  days: number;
  price: number;
}

export interface ProfileWork {
  title: string;
  client: string;
  tags: string[];
}

export interface ProfileReview {
  quote: string;
  author: string;
  company: string;
  score: number;
}

export interface ProfileJob {
  title: string;
  company: string;
  years: string;
}

// A freelancer's public page
export interface FreelancerProfile {
  id: string;
  name: string;
  role: string;
  // Photo path; empty when the person has no photo and initials are shown
  image: string;
  city: string;
  country: string;
  category: string;
  skills: string[];
  // Hourly rate in US dollars
  rate: number;
  rating: number;
  jobsDone: number;
  level: string;
  availability: string;
  verified: boolean;
  workType: string;
  bio: string;
  years: number;
  languages: string[];
  responseTime: string;
  about: string;
  packages: ProfilePackage[];
  portfolio: ProfileWork[];
  reviews: ProfileReview[];
  history: ProfileJob[];
}
