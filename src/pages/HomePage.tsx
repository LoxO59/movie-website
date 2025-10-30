import { movies } from '../data/movies';
import { MovieRow } from '../components/MovieRow';
import { Button } from '../components/ui/button';
import { Play, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface HomePageProps {
  onAddToList: (movie: any) => void;
}

export function HomePage({ onAddToList }: HomePageProps) {
  const navigate = useNavigate();
  const featuredMovie = movies.find((m) => m.id === 1);
  const trendingMovies = movies.filter((m) => m.trending);
  const actionMovies = movies.filter((m) => m.genre.includes('Action'));
  const dramaMovies = movies.filter((m) => m.genre.includes('Drama'));
  const sciFiMovies = movies.filter((m) => m.genre.includes('Sci-Fi'));
  const horrorMovies = movies.filter((m) => m.genre.includes('Horror'));

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      {featuredMovie && (
        <div className="relative h-[80vh] w-full">
          <div className="absolute inset-0">
            <ImageWithFallback
              src={featuredMovie.imageUrl}
              alt={featuredMovie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
          <div className="relative h-full flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="max-w-2xl space-y-4">
              <h1 className="text-white text-5xl md:text-6xl">{featuredMovie.title}</h1>
              <p className="text-gray-200 text-lg">{featuredMovie.description}</p>
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-green-500">{featuredMovie.rating}/10</span>
                <span>•</span>
                <span>{featuredMovie.year}</span>
                <span>•</span>
                <span>{featuredMovie.duration}</span>
              </div>
              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-gray-200"
                  onClick={() => navigate(`/movie/${featuredMovie.id}`)}
                >
                  <Play className="h-5 w-5 mr-2" />
                  Play
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-gray-500/50 text-white border-0 hover:bg-gray-500/70"
                  onClick={() => navigate(`/movie/${featuredMovie.id}`)}
                >
                  <Info className="h-5 w-5 mr-2" />
                  More Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className="relative -mt-32 space-y-12 pb-12">
        <MovieRow title="Trending Now" movies={trendingMovies} onAddToList={onAddToList} />
        <MovieRow title="Action & Adventure" movies={actionMovies} onAddToList={onAddToList} />
        <MovieRow title="Drama" movies={dramaMovies} onAddToList={onAddToList} />
        <MovieRow title="Sci-Fi Thrillers" movies={sciFiMovies} onAddToList={onAddToList} />
        <MovieRow title="Horror" movies={horrorMovies} onAddToList={onAddToList} />
      </div>
    </div>
  );
}
