import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Users, Search, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ArtistsPage() {
  const [principalInput, setPrincipalInput] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    const trimmed = principalInput.trim();
    if (!trimmed) {
      toast.error('Please enter an artist principal ID');
      return;
    }

    try {
      navigate({ to: `/artist/${trimmed}` });
    } catch (error) {
      toast.error('Invalid principal ID format');
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <Users className="h-16 w-16 mx-auto text-primary" />
          <h1 className="text-4xl font-bold">Discover Artists</h1>
          <p className="text-lg text-muted-foreground">
            Find and support talented musicians on BuskFund
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Find an Artist</CardTitle>
            <CardDescription>
              Enter an artist's principal ID to view their profile
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="principal">Artist Principal ID</Label>
              <div className="flex gap-2">
                <Input
                  id="principal"
                  value={principalInput}
                  onChange={(e) => setPrincipalInput(e.target.value)}
                  placeholder="Enter principal ID..."
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Button onClick={handleSearch} className="gap-2">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Artist discovery features are being developed. For now, you can visit an artist's profile
                if you have their principal ID.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
