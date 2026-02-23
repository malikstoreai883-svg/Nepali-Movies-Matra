import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Nepali Movies Matra — Free Nepali Movie Streaming',
  description: 'Watch unlimited Nepali movies for free. Stream directly inside the app with no redirects. Enjoy action, comedy, romance, classics, and more from the best of Nepali cinema.',
  keywords: 'Nepali movies, free movies, Nepali cinema, streaming, watch online, नेपाली चलचित्र',
  openGraph: {
    title: 'Nepali Movies Matra',
    description: 'Unlimited Nepali Movies, All Free. Stream directly with no redirects.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Navbar />
        <main style={{ minHeight: '100vh' }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
