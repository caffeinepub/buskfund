import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllMediaNewestFirst } from '../hooks/useMedia';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Music, AlertCircle, Loader2 } from 'lucide-react';
import MediaItemCard from '../components/media/MediaItemCard';
import type { MediaType } from '../backend';

type FilterType = 'all' | MediaType;

export default function MediaPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const { data: allMedia, isLoading, error } = useGetAllMediaNewestFirst();
  const navigate = useNavigate();

  const filteredMedia = allMedia?.filter((item) => {
    if (filter === 'all') return true;
    return item.mediaType === filter;
  }) || [];

  const handleArtistClick = (artistPrincipal: string) => {
    navigate({ to: `/artist/${artistPrincipal}` });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Discover Media</h1>
          <p className="text-muted-foreground">
            Explore music, videos, and live sessions from talented artists
          </p>
        </div>

        {/* Filter Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Filter by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={filter} onValueChange={(value) => setFilter(value as FilterType)}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="audio">Audio</TabsTrigger>
                <TabsTrigger value="video">Video</TabsTrigger>
                <TabsTrigger value="liveSession">Live Sessions</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card>
            <CardContent className="py-12">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Loading media...</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load media. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredMedia.length === 0 && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-2">
                <Music className="h-12 w-12 mx-auto text-muted-foreground" />
                <p className="text-muted-foreground">
                  {filter === 'all' 
                    ? 'No media available yet. Check back soon!'
                    : `No ${filter} media available yet.`}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Media List */}
        {!isLoading && !error && filteredMedia.length > 0 && (
          <div className="space-y-4">
            {filteredMedia.map((item, index) => (
              <MediaItemCard
                key={index}
                media={item}
                showArtistLink
                onArtistClick={() => handleArtistClick(item.artist.toString())}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
