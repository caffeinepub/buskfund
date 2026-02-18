import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { MediaItem, MediaType } from '../backend';

export function useGetMediaByArtist(principalText: string | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MediaItem[]>({
    queryKey: ['mediaByArtist', principalText],
    queryFn: async () => {
      if (!actor || !principalText) return [];
      return actor.getMediaByTextArtist(principalText);
    },
    enabled: !!actor && !actorFetching && !!principalText,
  });
}

export function useGetAllMediaNewestFirst() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MediaItem[]>({
    queryKey: ['allMediaNewestFirst'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMediaItemsNewestFirst();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetAudioMedia() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MediaItem[]>({
    queryKey: ['audioMedia'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAudioMediaItems();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetVideoMedia() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MediaItem[]>({
    queryKey: ['videoMedia'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVideoMediaItems();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetLiveSessionMedia() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MediaItem[]>({
    queryKey: ['liveSessionMedia'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLiveSessionMediaItems();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function getMediaTypeLabel(mediaType: MediaType): string {
  switch (mediaType) {
    case 'audio':
      return 'Audio';
    case 'video':
      return 'Video';
    case 'liveSession':
      return 'Live Session';
    default:
      return 'Unknown';
  }
}

export function formatUploadTime(uploadTime: bigint): string {
  const date = new Date(Number(uploadTime) / 1_000_000);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
