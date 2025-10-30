import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Play, Plus, ThumbsUp, Share2, ArrowLeft } from 'lucide-react';
import { Badge } from '../components/ui/badge';

interface MovieDetailPageProps {
  onAddToList: (movie: any) => void;
}

export function MovieDetailPage({ onAddToList }: MovieDetailPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4">Movie not found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const relatedMovies = movies
    .filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g)))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-[90vh] w-full">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={movie.imageUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex flex-col justify-between">
          <div className="pt-20 px-4 sm:px-6 lg:px-8">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </Button>
          </div>

          <div className="px-4 sm:px-6 lg:px-8 pb-16 max-w-4xl">
            <h1 className="text-5xl md:text-6xl mb-4">{movie.title}</h1>
            
            <div className="flex items-center gap-4 mb-6 text-gray-300">
              <span className="text-green-500">{movie.rating}/10</span>
              <span>•</span>
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.duration}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genre.map((genre) => (
                <Badge key={genre} variant="secondary" className="bg-gray-700 text-white">
                  {genre}
                </Badge>
              ))}
            </div>

            <p className="text-lg mb-8 max-w-2xl text-gray-200">{movie.description}</p>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                <Play className="h-5 w-5 mr-2" />
                Play
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-gray-500/50 text-white border-0 hover:bg-gray-500/70"
                onClick={() => onAddToList(movie)}
              >
                <Plus className="h-5 w-5 mr-2" />
                Add to List
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10"
              >
                <ThumbsUp className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Movies */}
      {relatedMovies.length > 0 && (
        <div className="px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-white mb-6">More Like This</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {relatedMovies.map((relatedMovie) => (
              <div
                key={relatedMovie.id}
                className="cursor-pointer transition-transform hover:scale-105"
                onClick={() => navigate(`/movie/${relatedMovie.id}`)}
              >
                <ImageWithFallback
                  src={relatedMovie.imageUrl}
                  alt={relatedMovie.title}
                  className="w-full aspect-[2/3] object-cover rounded-md"
                />
                <h3 className="text-white mt-2">{relatedMovie.title}</h3>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
