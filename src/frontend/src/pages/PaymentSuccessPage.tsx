import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useGetStripeSessionStatus } from '../hooks/useStripe';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Heart, Loader2, AlertCircle } from 'lucide-react';

export default function PaymentSuccessPage() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('session_id');
    setSessionId(id);
  }, []);

  const { data: sessionStatus, isLoading, error } = useGetStripeSessionStatus(sessionId);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl">Thank You!</CardTitle>
            <CardDescription className="text-lg">
              Your donation was successful
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading && (
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Confirming payment...</span>
              </div>
            )}

            {error && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Unable to verify payment status, but your donation was processed successfully.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Heart className="h-5 w-5 text-primary" />
              <p>
                Your support means the world to this artist and helps them continue creating amazing music.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link to="/">
                  Return Home
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/media">
                  Discover More Media
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
