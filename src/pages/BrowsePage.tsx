import { movies } from '../data/movies';
import { MovieCard } from '../components/MovieCard';
import { useState } from 'react';
import { Button } from '../components/ui/button';

interface BrowsePageProps {
  onAddToList: (movie: any) => void;
}

export function BrowsePage({ onAddToList }: BrowsePageProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  const genres = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Documentary'];

  const filteredMovies =
    selectedGenre === 'All'
      ? movies
      : movies.filter((movie) => movie.genre.includes(selectedGenre));

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-white mb-8">Browse Movies</h1>
        
        {/* Genre Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={selectedGenre === genre ? 'default' : 'outline'}
              className={
                selectedGenre === genre
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800'
              }
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </Button>
          ))}
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onAddToList={onAddToList} />
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            No movies found in this genre.
          </div>
        )}
      </div>
    </div>
  );
}
