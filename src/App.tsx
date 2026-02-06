import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import ContentModal from './components/ContentModal';
import Footer from './components/Footer';
import { HERO_MOVIE, CATEGORIES } from './data/mockData';
import { Movie } from './types';
import { Toaster } from 'sonner';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-red-600 selection:text-white">
      <Toaster position="top-center" expand={false} richColors />
      <Navbar />
      
      <main className="relative pb-20">
        <Hero movie={HERO_MOVIE} onOpenModal={handleOpenModal} />
        
        <div className="relative -mt-24 space-y-12 pb-20 md:-mt-32">
          {CATEGORIES.map((category) => (
            <MovieRow
              key={category.title}
              title={category.title}
              movies={category.movies}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      </main>

      <ContentModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <Footer />
    </div>
  );
};

export default App;