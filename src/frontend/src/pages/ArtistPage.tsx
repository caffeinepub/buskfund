import { useParams } from '@tanstack/react-router';
import { useGetUserProfile } from '../hooks/useQueries';
import { useIsStripeConfigured } from '../hooks/useStripe';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import DonateCard from '../components/donations/DonateCard';
import ArtistMediaSection from '../components/media/ArtistMediaSection';
import { User, MapPin, AlertCircle } from 'lucide-react';

export default function ArtistPage() {
  const { principal } = useParams({ from: '/artist/$principal' });
  const { data: profile, isLoading, error } = useGetUserProfile(principal);
  const { data: isStripeConfigured } = useIsStripeConfigured();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">Loading artist profile...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Artist profile not found. This artist may not have set up their profile yet.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Artist Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-6">
                <Avatar className="h-24 w-24">
                  {profile.avatar ? (
                    <AvatarImage src={profile.avatar.getDirectURL()} alt={profile.displayName} />
                  ) : (
                    <AvatarFallback>
                      <User className="h-12 w-12" />
                    </AvatarFallback>
                  )}
                </Avatar>
                
                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{profile.displayName}</h1>
                    {profile.location && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{profile.location}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {profile.genres.map((genre) => (
                      <Badge key={genre} variant="secondary">
                        {genre}
                      </Badge>
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {profile.bio}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Media Section */}
          <ArtistMediaSection artistPrincipal={principal} />
        </div>

        {/* Donation Card */}
        <div className="lg:col-span-1">
          <DonateCard
            artistName={profile.displayName}
            stripeAccountId={profile.stripeAccountId}
            isStripeConfigured={isStripeConfigured || false}
          />
        </div>
      </div>
    </div>
  );
}
