import { Movie } from '../types/movie';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play, Plus, ThumbsUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

interface MovieCardProps {
  movie: Movie;
  onAddToList?: (movie: Movie) => void;
}

export function MovieCard({ movie, onAddToList }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <div
      className="group relative aspect-[2/3] rounded-md overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <ImageWithFallback
        src={movie.imageUrl}
        alt={movie.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
          <h3 className="text-white">{movie.title}</h3>
          <div className="flex items-center gap-2 text-gray-300">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="bg-white text-black hover:bg-gray-200"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/movie/${movie.id}`);
              }}
            >
              <Play className="h-4 w-4 mr-1" />
              Play
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/10"
              onClick={(e) => {
                e.stopPropagation();
                onAddToList?.(movie);
              }}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <ThumbsUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
