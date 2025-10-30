export interface Movie {
  id: number;
  title: string;
  description: string;
  year: number;
  rating: number;
  duration: string;
  genre: string[];
  imageUrl: string;
  featured?: boolean;
  trending?: boolean;
}
