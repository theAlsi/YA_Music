import { useCallback, useRef, useState } from 'react';

import { TextInputEndEditingEvent } from 'react-native';

import { useMusicStore } from '@entities/music';

import { deletePlaylistService, updatePlaylistNameService } from '@shared/api';
import { useApi } from '@shared/lib';

import { PlayListItemsProps } from '../types';

interface UseEditPlaylist {
  textTitle: string;
  isEditTitle: boolean;

  setTextTitle: React.Dispatch<React.SetStateAction<string>>;
  setIsEditTitle: React.Dispatch<React.SetStateAction<boolean>>;
  onEndEditingText: (event: TextInputEndEditingEvent) => Promise<void>;
  onDelete: () => Promise<void>;
}

export const useEditPlaylist = (
  playlist: PlayListItemsProps,
  onLoadPlaylists: () => Promise<void>,
): UseEditPlaylist => {
  const userId = useMusicStore(s => s.userId);

  const titleRef = useRef(playlist.title);

  const { run: updateTitlePlaylist } = useApi(updatePlaylistNameService);
  const { run: deletePlaylist } = useApi(deletePlaylistService);

  const [textTitle, setTextTitle] = useState(playlist.title);
  const [isEditTitle, setIsEditTitle] = useState(false);

  const onEndEditingText = useCallback(
    async (event: TextInputEndEditingEvent) => {
      const title = event.nativeEvent.text;

      if (title === titleRef.current || !userId) return;

      try {
        await updateTitlePlaylist(String(userId), playlist.kind, title);

        setIsEditTitle(false);
        titleRef.current = title;
        setTextTitle(title);
      } catch (err) {
        console.error(err);
      }
    },
    [],
  );

  const onDelete = useCallback(async () => {
    try {
      if (!userId) return;

      await deletePlaylist(String(userId), playlist.kind);

      onLoadPlaylists();
    } catch (err) {
      console.error(err);
    }
  }, []);

  return {
    textTitle,
    isEditTitle,

    setTextTitle,
    setIsEditTitle,
    onEndEditingText,
    onDelete,
  };
};
