import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Compass, AlertCircle } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <Compass className="h-16 w-16 mx-auto text-primary" />
          <h1 className="text-4xl font-bold">Explore Categories</h1>
          <p className="text-lg text-muted-foreground">
            Browse music by genre and style
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              Category browsing and filtering features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                We're building an amazing category browsing experience where you'll be able to discover
                music by genre, filter by media type (recordings, live sessions, videos), and explore
                artists by category. Check back soon!
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
