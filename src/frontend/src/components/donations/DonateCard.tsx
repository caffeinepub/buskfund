import { useState } from 'react';
import { useCreateCheckoutSession, useCreateGuestCheckoutSession } from '../../hooks/useStripe';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Heart, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import type { ShoppingItem } from '../../backend';

interface DonateCardProps {
  artistName: string;
  stripeAccountId?: string;
  isStripeConfigured: boolean;
}

export default function DonateCard({ artistName, stripeAccountId, isStripeConfigured }: DonateCardProps) {
  const [amount, setAmount] = useState('10.00');
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  
  const createCheckout = useCreateCheckoutSession();
  const createGuestCheckout = useCreateGuestCheckoutSession();

  const canDonate = isStripeConfigured && !!stripeAccountId;

  const handleDonate = async () => {
    // Early guard: prevent checkout if Stripe is not configured
    if (!isStripeConfigured) {
      toast.error('Donations are not available yet. Stripe payment processing is not configured.');
      return;
    }

    // Early guard: prevent checkout if artist has no Stripe account
    if (!stripeAccountId) {
      toast.error('This artist has not set up their payment account yet.');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    try {
      const items: ShoppingItem[] = [{
        productName: `Support ${artistName}`,
        productDescription: `Donation to support ${artistName}'s music`,
        priceInCents: BigInt(Math.round(amountNum * 100)),
        currency: 'usd',
        quantity: BigInt(1),
      }];

      // Use guest checkout for anonymous users, authenticated checkout for logged-in users
      const session = isAuthenticated 
        ? await createCheckout.mutateAsync(items)
        : await createGuestCheckout.mutateAsync(items);
      
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      window.location.href = session.url;
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to start donation process';
      
      if (errorMessage.includes('Stripe needs to be first configured')) {
        toast.error('Donations are not available yet. Please check back later.');
      } else {
        toast.error('Failed to start donation process. Please try again.');
      }
      
      console.error('Donation error:', error);
    }
  };

  const isPending = createCheckout.isPending || createGuestCheckout.isPending;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          Support This Artist
        </CardTitle>
        <CardDescription>
          Show your appreciation with a donation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!canDonate && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {!isStripeConfigured 
                ? 'Donations are not available yet. Please check back later.'
                : 'This artist has not set up their payment account yet.'}
            </AlertDescription>
          </Alert>
        )}

        {canDonate && (
          <>
            <div className="space-y-2">
              <Label htmlFor="amount">Donation Amount (USD)</Label>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-lg"
                />
              </div>
            </div>

            <Button 
              onClick={handleDonate} 
              disabled={isPending}
              className="w-full gap-2"
              size="lg"
            >
              <Heart className="h-4 w-4" />
              {isPending ? 'Processing...' : 'Donate Now'}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              A 10% platform fee supports BuskFund's operations
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
