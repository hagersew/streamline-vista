export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  banner: string;
  year: number;
  rating: string;
  duration: string;
  genres: string[];
  match: number;
}

export interface MovieCategory {
  title: string;
  movies: Movie[];
}