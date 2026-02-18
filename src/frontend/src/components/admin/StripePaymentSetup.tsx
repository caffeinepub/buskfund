import { useState } from 'react';
import { useIsStripeConfigured, useSetStripeConfiguration } from '../../hooks/useStripe';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import type { StripeConfiguration } from '../../backend';

export default function StripePaymentSetup() {
  const { data: isConfigured, isLoading } = useIsStripeConfigured();
  const setConfig = useSetStripeConfiguration();
  const [secretKey, setSecretKey] = useState('');
  const [countries, setCountries] = useState('US,CA,GB,AU');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!secretKey.trim()) {
      toast.error('Please enter your Stripe secret key');
      return;
    }

    const countryList = countries.split(',').map(c => c.trim()).filter(Boolean);
    if (countryList.length === 0) {
      toast.error('Please enter at least one country code');
      return;
    }

    try {
      const config: StripeConfiguration = {
        secretKey: secretKey.trim(),
        allowedCountries: countryList,
      };

      await setConfig.mutateAsync(config);
      toast.success('Stripe configuration saved successfully! Donations are now enabled.');
      setSecretKey('');
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to save Stripe configuration';
      
      if (errorMessage.includes('Unauthorized') || errorMessage.includes('Only admins')) {
        toast.error('Admin access required to configure Stripe payments.');
      } else {
        toast.error('Failed to save Stripe configuration. Please check your settings and try again.');
      }
      
      console.error('Stripe config error:', error);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isConfigured) {
    return (
      <Alert>
        <CheckCircle2 className="h-4 w-4" />
        <AlertDescription>
          Stripe payment processing is configured and ready to accept donations.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configure Stripe Payments</CardTitle>
        <CardDescription>
          Set up Stripe to enable donation processing on the platform
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Stripe must be configured before artists can receive donations. Get your secret key from the Stripe Dashboard.
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="secretKey">Stripe Secret Key *</Label>
            <Input
              id="secretKey"
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="sk_test_..."
              required
            />
            <p className="text-xs text-muted-foreground">
              Your Stripe secret key (starts with sk_test_ or sk_live_)
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="countries">Allowed Countries *</Label>
            <Input
              id="countries"
              value={countries}
              onChange={(e) => setCountries(e.target.value)}
              placeholder="US,CA,GB,AU"
              required
            />
            <p className="text-xs text-muted-foreground">
              Comma-separated country codes (e.g., US, CA, GB)
            </p>
          </div>

          <Button type="submit" disabled={setConfig.isPending} className="w-full">
            {setConfig.isPending ? 'Saving Configuration...' : 'Save Configuration'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
