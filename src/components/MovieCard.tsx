import React from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onOpenModal: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onOpenModal }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1, zIndex: 10 }}
      transition={{ duration: 0.3 }}
      className="group relative h-40 w-[280px] flex-shrink-0 cursor-pointer overflow-hidden rounded-md md:h-48 md:w-[320px]"
      onClick={() => onOpenModal(movie)}
    >
      <img
        src={movie.thumbnail}
        alt={movie.title}
        className="h-full w-full object-cover transition-transform duration-300"
      />

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white transition-all hover:bg-gray-200">
            <Play className="h-4 w-4 fill-black text-black" />
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
            <Plus className="h-4 w-4" />
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
            <ThumbsUp className="h-4 w-4" />
          </div>
          <div className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-green-500">{movie.match}% Match</span>
            <span className="border border-gray-400 px-1 text-[10px] uppercase text-white">
              {movie.rating}
            </span>
            <span className="text-gray-300">{movie.duration}</span>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px] text-gray-300">
            {movie.genres.map((genre) => (
              <span key={genre} className="flex items-center after:ml-2 after:inline-block after:h-1 after:w-1 after:rounded-full after:bg-gray-500 last:after:hidden">
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;