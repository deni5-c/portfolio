export interface Artwork {
  id: number;
  title: string;
  description: string;
  medium: string;         // "Digital Painting", "3D Render", "Concept Art" etc.
  tags: string[];
  year: number;
  dimensions: string;     // "3840x2160px"
  color: string;
  featured: boolean;
  series?: string;
  behanceUrl?: string;
  artstationUrl?: string;
}

export interface Exhibition {
  name: string;
  location: string;
  year: string;
  type: 'solo' | 'group' | 'online';
  description: string;
}

export interface Technique {
  name: string;
  level: number;
  category: 'software' | 'traditional' | 'style';
}

export interface CommissionForm {
  name: string;
  email: string;
  type: string;
  budget: string;
  description: string;
}
