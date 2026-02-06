import React from 'react';
import { Play, Info } from 'lucide-react';
import { Movie } from '../types';
import { motion } from 'framer-motion';

interface HeroProps {
  movie: Movie;
  onOpenModal: (movie: Movie) => void;
}

const Hero: React.FC<HeroProps> = ({ movie, onOpenModal }) => {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden md:h-[90vh]">
      <div className="absolute inset-0">
        <img
          src={movie.banner}
          alt={movie.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="relative flex h-full flex-col justify-center px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="mb-4 text-4xl font-extrabold text-white md:text-7xl">
            {movie.title}
          </h1>
          <p className="mb-8 line-clamp-3 text-lg text-gray-200 md:text-xl">
            {movie.description}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 rounded bg-white px-6 py-2.5 text-lg font-bold text-black transition-all hover:bg-white/80 md:px-10">
              <Play className="h-6 w-6 fill-black" />
              Play
            </button>
            <button
              onClick={() => onOpenModal(movie)}
              className="flex items-center gap-2 rounded bg-gray-500/50 px-6 py-2.5 text-lg font-bold text-white backdrop-blur-md transition-all hover:bg-gray-500/70 md:px-10"
            >
              <Info className="h-6 w-6" />
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;