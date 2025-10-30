import { MovieCard } from '../components/MovieCard';
import { Movie } from '../types/movie';

interface MyListPageProps {
  myList: Movie[];
  onAddToList: (movie: any) => void;
}

export function MyListPage({ myList, onAddToList }: MyListPageProps) {
  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-white mb-8">My List</h1>

        {myList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {myList.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onAddToList={onAddToList} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-12">
            <p className="mb-2">Your list is empty</p>
            <p>Add movies to your list to watch them later</p>
          </div>
        )}
      </div>
    </div>
  );
}
