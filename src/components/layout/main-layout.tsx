import { Header } from './header';
import { Footer } from './footer';
import { Analytics } from '../analytics';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
