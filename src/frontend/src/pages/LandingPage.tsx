import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Music, Heart, Zap, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                Street Music,
                <br />
                <span className="text-primary">Digital Stage</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Share your music with the world and receive support from fans who love what you do.
                BuskFund brings the spirit of street performance to the digital age.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link to="/dashboard">
                    Get Started
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/categories">
                    Explore Music
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/buskfund-hero.dim_1600x900.png"
                alt="Street musician performing"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why BuskFund?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A platform built for musicians, by music lovers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Music className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Share Your Art</h3>
              <p className="text-muted-foreground">
                Upload recordings, live sessions, and videos. Organize your work into categories and reach new audiences.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Receive Support</h3>
              <p className="text-muted-foreground">
                Connect your Stripe account and receive donations directly from fans who appreciate your music.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Keep 90%</h3>
              <p className="text-muted-foreground">
                We only take a 10% platform fee. The rest goes directly to you, supporting your musical journey.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="py-12 text-center space-y-6">
            <Users className="h-16 w-16 mx-auto text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Join the BuskFund Community
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're a street performer, bedroom producer, or touring musician,
              BuskFund gives you the tools to share your passion and earn support.
            </p>
            <Button size="lg" asChild>
              <Link to="/dashboard">
                Start Your Journey
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
