import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { SearchPage } from './pages/SearchPage';
import { MyListPage } from './pages/MyListPage';
import { ProfilePage } from './pages/ProfilePage';
import { useState } from 'react';
import { Movie } from './types/movie';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [myList, setMyList] = useState<Movie[]>([]);

  const handleAddToList = (movie: Movie) => {
    if (myList.find((m) => m.id === movie.id)) {
      toast.info(`${movie.title} is already in your list`);
    } else {
      setMyList([...myList, movie]);
      toast.success(`${movie.title} added to your list`);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage onAddToList={handleAddToList} />} />
          <Route path="/browse" element={<BrowsePage onAddToList={handleAddToList} />} />
          <Route path="/movie/:id" element={<MovieDetailPage onAddToList={handleAddToList} />} />
          <Route path="/search" element={<SearchPage onAddToList={handleAddToList} />} />
          <Route path="/my-list" element={<MyListPage myList={myList} onAddToList={handleAddToList} />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster theme="dark" position="bottom-right" />
      </div>
    </Router>
  );
}
