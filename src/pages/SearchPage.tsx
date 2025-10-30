import { movies } from '../data/movies';
import { MovieCard } from '../components/MovieCard';
import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Search } from 'lucide-react';

interface SearchPageProps {
  onAddToList: (movie: any) => void;
}

export function SearchPage({ onAddToList }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-6 bg-gray-900 border-gray-700 text-white placeholder:text-gray-400"
              autoFocus
            />
          </div>
        </div>

        {searchQuery ? (
          <>
            <h2 className="text-white mb-6">
              {filteredMovies.length > 0
                ? `Found ${filteredMovies.length} ${filteredMovies.length === 1 ? 'result' : 'results'}`
                : 'No results found'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onAddToList={onAddToList} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center text-gray-400 py-12">
            <Search className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>Start typing to search for movies</p>
          </div>
        )}
      </div>
    </div>
  );
}
