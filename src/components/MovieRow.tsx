import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { Movie } from '../types';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onOpenModal: (movie: Movie) => void;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, onOpenModal }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-8 space-y-2 md:mb-12">
      <h2 className="px-4 text-xl font-bold text-white md:px-12 md:text-2xl">
        {title}
      </h2>

      <div className="group relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 m-auto h-full w-12 bg-black/50 text-white opacity-0 transition-opacity hover:scale-110 group-hover:opacity-100 disabled:hidden"
        >
          <ChevronLeft className="mx-auto h-8 w-8" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto px-4 scrollbar-hide md:px-12"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onOpenModal={onOpenModal} />
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 m-auto h-full w-12 bg-black/50 text-white opacity-0 transition-opacity hover:scale-110 group-hover:opacity-100"
        >
          <ChevronRight className="mx-auto h-8 w-8" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;