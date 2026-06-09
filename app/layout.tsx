import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Jolt - AI-Powered Job Search Assistant',
  description:
    'Accelerate your job search with AI. Get personalized job recommendations, interview prep, and career guidance.',
  keywords: ['job search', 'AI', 'career', 'job assistant', 'employment'],
  openGraph: {
    title: 'Jolt - AI-Powered Job Search Assistant',
    description: 'Accelerate your job search with AI-powered assistance',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
