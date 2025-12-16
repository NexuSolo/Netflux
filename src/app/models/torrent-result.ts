export interface TorrentResult {
  id: number;
  title: string;
  seeders: number;
  leechers: number;
  downloads: number | null;
  size: number;
  category_id: number;
  uploaded_at: string;
  link: string;
}
