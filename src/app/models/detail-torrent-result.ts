export interface DetailTorrentResult {
  id: number;
  title: string;
  seeders: number;
  leechers: number;
  downloads: number | null;
  size: number;
  category_id: number;
  uploaded_at: string;
  link: string;
  description: string | null;
  hash: string | null;
  updated_at: string;
  type: 'movie' | 'tv' | null;
  tmdb_id: number | null;
}
