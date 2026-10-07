import { Playlist } from './playlist';
import { Album, Artist, Track } from './track';

export const SearchItemTypes = {
  Artist: 'artist',
  Playlist: 'playlist',
  Track: 'track',
  Album: 'album',
  Wave: 'wave',
  Clip: 'clip',
  Concert: 'concert',
} as const;

export type SearchItemType =
  (typeof SearchItemTypes)[keyof typeof SearchItemTypes];

export type SearchResponseType = 'mixed';

export interface SearchFilters {
  id: SearchItemType;
  displayName: string;
}

export interface SearchArtistItem {
  type: typeof SearchItemTypes.Artist;
  artist: Artist;
}

export interface SearchPlaylistItem {
  type: typeof SearchItemTypes.Playlist;
  playlist: Playlist;
}

export interface SearchTrackItem {
  type: typeof SearchItemTypes.Track;
  track: Track;
}

export interface SearchAlbumItem {
  type: typeof SearchItemTypes.Album;
  album: Album;
}

export type SearchItem =
  | SearchArtistItem
  | SearchPlaylistItem
  | SearchTrackItem
  | SearchAlbumItem;

export interface SearchMixed {
  searchRequestId: string;
  responseType: SearchResponseType;
  text: string;
  perPage: number;
  lastPage: boolean;
  misspellCorrected: boolean;
  results: SearchItem[];
  filters: SearchFilters[];
}
