import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Plus, ThumbsUp, Volume2 } from 'lucide-react';
import { Movie } from '../types';

interface ContentModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

const ContentModal: React.FC<ContentModalProps> = ({ movie, isOpen, onClose }) => {
  if (!movie) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-[#181818] text-white shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-all hover:bg-black/80"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative aspect-video w-full">
              <img
                src={movie.banner}
                alt={movie.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
              
              <div className="absolute bottom-10 left-10 space-y-6">
                <h2 className="text-4xl font-bold md:text-6xl">{movie.title}</h2>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 rounded bg-white px-8 py-2 text-lg font-bold text-black transition-all hover:bg-white/80">
                    <Play className="h-6 w-6 fill-black" />
                    Play
                  </button>
                  <button className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
                    <Plus className="h-6 w-6" />
                  </button>
                  <button className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
                    <ThumbsUp className="h-6 w-6" />
                  </button>
                  <button className="ml-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-400 bg-black/40 text-white transition-all hover:border-white">
                    <Volume2 className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 p-10 md:grid-cols-3">
              <div className="col-span-2 space-y-6">
                <div className="flex items-center gap-2 font-semibold">
                  <span className="text-green-500">{movie.match}% Match</span>
                  <span className="text-gray-400">{movie.year}</span>
                  <span className="border border-gray-500 px-1.5 text-xs text-white">
                    {movie.rating}
                  </span>
                  <span className="text-gray-400">{movie.duration}</span>
                  <span className="rounded border border-gray-700 px-1 text-[10px] text-gray-500">HD</span>
                </div>
                <p className="text-lg leading-relaxed text-gray-300">
                  {movie.description}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-gray-500">Genres: </span>
                  <span className="text-gray-300">{movie.genres.join(', ')}</span>
                </div>
                <div>
                  <span className="text-gray-500">Cast: </span>
                  <span className="text-gray-300">Tom Cruise, Emily Blunt, Bill Paxton</span>
                </div>
                <div>
                  <span className="text-gray-500">This movie is: </span>
                  <span className="text-gray-300">Exciting, Mind-bending, Visual Masterpiece</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContentModal;