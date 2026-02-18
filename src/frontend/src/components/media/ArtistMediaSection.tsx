import { useGetMediaByArtist } from '../../hooks/useMedia';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Music, AlertCircle, Loader2 } from 'lucide-react';
import MediaItemCard from './MediaItemCard';

interface ArtistMediaSectionProps {
  artistPrincipal: string;
}

export default function ArtistMediaSection({ artistPrincipal }: ArtistMediaSectionProps) {
  const { data: mediaItems, isLoading, error } = useGetMediaByArtist(artistPrincipal);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Media
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading media...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Media
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load media. Please try again later.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!mediaItems || mediaItems.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Media
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              This artist hasn't uploaded any media yet. Check back soon!
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Media ({mediaItems.length})
          </CardTitle>
        </CardHeader>
      </Card>
      
      <div className="space-y-4">
        {mediaItems.map((item, index) => (
          <MediaItemCard key={index} media={item} />
        ))}
      </div>
    </div>
  );
}
