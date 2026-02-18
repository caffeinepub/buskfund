import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Music, Video, Radio, ExternalLink, Calendar } from 'lucide-react';
import type { MediaItem } from '../../backend';
import { getMediaTypeLabel, formatUploadTime } from '../../hooks/useMedia';

interface MediaItemCardProps {
  media: MediaItem;
  showArtistLink?: boolean;
  onArtistClick?: () => void;
}

export default function MediaItemCard({ media, showArtistLink, onArtistClick }: MediaItemCardProps) {
  const mediaUrl = media.media?.getDirectURL();
  const hasMediaFile = !!mediaUrl;
  const hasExternalUrl = !!media.externalUrl;

  const getMediaIcon = () => {
    switch (media.mediaType) {
      case 'audio':
        return <Music className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'liveSession':
        return <Radio className="h-5 w-5" />;
      default:
        return <Music className="h-5 w-5" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <CardTitle className="flex items-center gap-2">
              {getMediaIcon()}
              {media.title}
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{getMediaTypeLabel(media.mediaType)}</Badge>
              <Badge variant="outline">{media.category}</Badge>
            </div>
          </div>
          {showArtistLink && onArtistClick && (
            <Button variant="ghost" size="sm" onClick={onArtistClick}>
              View Artist
            </Button>
          )}
        </div>
        {media.description && (
          <CardDescription className="mt-2">{media.description}</CardDescription>
        )}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
          <Calendar className="h-3 w-3" />
          <span>{formatUploadTime(media.uploadTime)}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Audio Player */}
        {media.mediaType === 'audio' && hasMediaFile && (
          <audio controls className="w-full">
            <source src={mediaUrl} type="audio/mpeg" />
            <source src={mediaUrl} type="audio/wav" />
            <source src={mediaUrl} type="audio/ogg" />
            Your browser does not support the audio element.
          </audio>
        )}

        {/* Video Player */}
        {media.mediaType === 'video' && hasMediaFile && (
          <video controls className="w-full rounded-lg">
            <source src={mediaUrl} type="video/mp4" />
            <source src={mediaUrl} type="video/webm" />
            <source src={mediaUrl} type="video/ogg" />
            Your browser does not support the video element.
          </video>
        )}

        {/* External URL Link */}
        {hasExternalUrl && (
          <Button variant="outline" className="w-full gap-2" asChild>
            <a href={media.externalUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
              Open External Link
            </a>
          </Button>
        )}

        {/* No Media Available */}
        {!hasMediaFile && !hasExternalUrl && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No media file or link available for this item.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
