import { Link } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import LoginButton from '../auth/LoginButton';
import { Button } from '@/components/ui/button';
import { Music, Compass, Users, LayoutDashboard, Film } from 'lucide-react';
import type { ReactNode } from 'react';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img 
                src="/assets/generated/buskfund-logo.dim_512x512.png" 
                alt="BuskFund" 
                className="h-10 w-10 object-contain"
              />
              <span className="text-2xl font-bold tracking-tight">BuskFund</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost" asChild>
                <Link to="/" className="gap-2">
                  <Music className="h-4 w-4" />
                  Home
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/media" className="gap-2">
                  <Film className="h-4 w-4" />
                  Media
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/categories" className="gap-2">
                  <Compass className="h-4 w-4" />
                  Explore
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/artists" className="gap-2">
                  <Users className="h-4 w-4" />
                  Artists
                </Link>
              </Button>
              {isAuthenticated && (
                <Button variant="ghost" asChild>
                  <Link to="/dashboard" className="gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                </Button>
              )}
            </nav>

            <LoginButton />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-card/30 mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} BuskFund</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors underline"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
