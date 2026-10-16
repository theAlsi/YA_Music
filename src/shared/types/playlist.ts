import { Owner, Cover } from './service';
import { TrackItem } from './track';

export interface Playlist {
  playlistUuid: string;
  description: string;
  descriptionFormatted: string;
  available: boolean;
  collective: boolean;
  cover?: Cover;
  created: string;
  modified: string;
  backgroundColor: string;
  textColor: string;
  durationMs: number;
  isBanner: boolean;
  isPremiere: boolean;
  kind: number;
  ogImage?: string;
  owner: Owner;
  prerolls?: Array<any>;
  revision: number;
  snapshot: number;
  tags: Array<{
    id?: string;
    value?: string;
  }>;
  title: string;
  trackCount: number;
  uid: number;
  visibility: 'public' | 'private';
  likesCount: number;
  tracks: Array<TrackItem>;
  backgroundImageUrl?: string;
}

export type Action = 'insert' | 'delete';

export type PlaylistDiffEntry = {
  op: Action;
  at?: number;
  from?: number;
  to?: number;
  tracks?: { id: string; albumId: string }[];
};
