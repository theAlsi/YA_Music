import { Track, Artist } from './track';

export interface PopularTracksService {
  pager: {
    page: number;
    perPage: number;
    total: number;
  };
  tracks: Track[];
}

export interface AlbumArtist {
  id: number;
  albumType: string;
  title: string;
  cover: {
    uri: string;
    color: string;
    derivedColors: {
      accent: string;
      average: string;
      miniPlayer: string;
      waveText: string;
    };
  };
}

export interface AlbumsByArtistService {
  items: {
    data: {
      album: AlbumArtist;
      artists: Artist[];
      releaseDate: string;
    };
    type: string;
  }[];
}
