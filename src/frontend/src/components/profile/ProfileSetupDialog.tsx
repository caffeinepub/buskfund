import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import ArtistProfileForm from './ArtistProfileForm';

interface ProfileSetupDialogProps {
  open: boolean;
}

export default function ProfileSetupDialog({ open }: ProfileSetupDialogProps) {
  return (
    <Dialog open={open}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Welcome to BuskFund!</DialogTitle>
          <DialogDescription>
            Let's set up your artist profile so you can start sharing your music and receiving support from fans.
          </DialogDescription>
        </DialogHeader>
        <ArtistProfileForm isSetup />
      </DialogContent>
    </Dialog>
  );
}
