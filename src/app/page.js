'use client';
import HeroBanner from '@/components/HeroBanner';
import MovieCarousel from '@/components/MovieCarousel';
import { getTrending, getRecentlyAdded, getMoviesByCategory, getPopularClassics } from '@/lib/movies';

export default function HomePage() {
  const trending = getTrending(12);
  const recent = getRecentlyAdded(12);
  const action = getMoviesByCategory('action');
  const comedy = getMoviesByCategory('comedy');
  const romance = getMoviesByCategory('romance');
  const classics = getPopularClassics(12);
  const family = getMoviesByCategory('family');
  const thriller = getMoviesByCategory('thriller');
  const awardWinning = getMoviesByCategory('award-winning');

  return (
    <>
      <HeroBanner />
      <div style={{ marginTop: '-80px', position: 'relative', zIndex: 2 }}>
        <MovieCarousel title="🔥 Trending Now" movies={trending} />
        <MovieCarousel title="🆕 Recently Added" movies={recent} />
        <MovieCarousel title="🎬 Action" movies={action} />
        <MovieCarousel title="😂 Comedy" movies={comedy} />
        <MovieCarousel title="💕 Romance" movies={romance} />
        <MovieCarousel title="👨‍👩‍👧‍👦 Family" movies={family} />
        <MovieCarousel title="🔥 Thriller" movies={thriller} />
        <MovieCarousel title="🎞️ Classic Nepali Movies" movies={classics} />
        <MovieCarousel title="🏆 Award-Winning" movies={awardWinning} />
      </div>
    </>
  );
}
