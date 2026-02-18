import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { useIsCallerAdmin } from '../hooks/useAuthz';
import { useIsStripeConfigured } from '../hooks/useStripe';
import { useNavigate } from '@tanstack/react-router';
import ProfileSetupDialog from '../components/profile/ProfileSetupDialog';
import ArtistProfileForm from '../components/profile/ArtistProfileForm';
import StripePaymentSetup from '../components/admin/StripePaymentSetup';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, User, Music, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: isStripeConfigured } = useIsStripeConfigured();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const handleViewProfile = () => {
    if (identity) {
      const principal = identity.getPrincipal().toString();
      navigate({ to: '/artist/$principal', params: { principal } });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please log in to access your dashboard.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (profileLoading || adminLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <ProfileSetupDialog open={showProfileSetup} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your artist profile, media, and settings
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList>
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="media" className="gap-2">
              <Music className="h-4 w-4" />
              Media
            </TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="admin" className="gap-2">
                <Settings className="h-4 w-4" />
                Admin
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="profile">
            <ArtistProfileForm />
            {userProfile && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Your Public Profile</CardTitle>
                  <CardDescription>
                    View how your profile appears to visitors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={handleViewProfile}>
                    View Public Profile
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="media">
            <Card>
              <CardHeader>
                <CardTitle>Media Management</CardTitle>
                <CardDescription>
                  Upload and manage your recordings, live sessions, and videos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Media management features are coming soon. You'll be able to upload and organize your music here.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {isAdmin && (
            <TabsContent value="admin">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Admin Controls</CardTitle>
                    <CardDescription>
                      Platform configuration and management
                    </CardDescription>
                  </CardHeader>
                </Card>

                {!isStripeConfigured && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Stripe payment processing must be configured before artists can receive donations.
                    </AlertDescription>
                  </Alert>
                )}

                <StripePaymentSetup />
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </>
  );
}
