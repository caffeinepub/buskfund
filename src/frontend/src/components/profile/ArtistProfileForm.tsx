import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSaveCallerUserProfile, useGetCallerUserProfile } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AvatarUploader from './AvatarUploader';
import { toast } from 'sonner';
import type { UserProfile } from '../../backend';
import type { ExternalBlob } from '../../backend';

interface ProfileFormData {
  displayName: string;
  bio: string;
  genres: string;
  location: string;
}

interface ArtistProfileFormProps {
  isSetup?: boolean;
}

export default function ArtistProfileForm({ isSetup = false }: ArtistProfileFormProps) {
  const { data: currentProfile } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const [avatar, setAvatar] = useState<ExternalBlob | undefined>(currentProfile?.avatar);

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    defaultValues: {
      displayName: currentProfile?.displayName || '',
      bio: currentProfile?.bio || '',
      genres: currentProfile?.genres?.join(', ') || '',
      location: currentProfile?.location || '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    try {
      const profile: UserProfile = {
        displayName: data.displayName,
        bio: data.bio,
        genres: data.genres.split(',').map(g => g.trim()).filter(Boolean),
        location: data.location || undefined,
        avatar: avatar || undefined,
        stripeAccountId: currentProfile?.stripeAccountId || undefined,
      };

      await saveProfile.mutateAsync(profile);
      toast.success(isSetup ? 'Profile created successfully!' : 'Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to save profile. Please try again.');
      console.error('Profile save error:', error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isSetup ? 'Create Your Artist Profile' : 'Edit Profile'}</CardTitle>
        <CardDescription>
          {isSetup ? 'Tell your fans about yourself and your music' : 'Update your artist information'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label>Profile Picture</Label>
            <AvatarUploader currentAvatar={avatar} onAvatarChange={setAvatar} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name *</Label>
            <Input
              id="displayName"
              {...register('displayName', { required: 'Display name is required' })}
              placeholder="Your artist name"
            />
            {errors.displayName && (
              <p className="text-sm text-destructive">{errors.displayName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio *</Label>
            <Textarea
              id="bio"
              {...register('bio', { required: 'Bio is required' })}
              placeholder="Tell your story..."
              rows={4}
            />
            {errors.bio && (
              <p className="text-sm text-destructive">{errors.bio.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="genres">Genres *</Label>
            <Input
              id="genres"
              {...register('genres', { required: 'At least one genre is required' })}
              placeholder="Jazz, Blues, Folk (comma-separated)"
            />
            {errors.genres && (
              <p className="text-sm text-destructive">{errors.genres.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location (optional)</Label>
            <Input
              id="location"
              {...register('location')}
              placeholder="City, Country"
            />
          </div>

          <Button type="submit" disabled={saveProfile.isPending} className="w-full">
            {saveProfile.isPending ? 'Saving...' : isSetup ? 'Create Profile' : 'Update Profile'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
