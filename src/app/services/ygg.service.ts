import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Observable } from 'rxjs';
import { DetailTorrentResult } from '../models/detail-torrent-result';
import { OrderBy } from '../models/order-by';
import { PerPage } from '../models/per-page';
import { TorrentResult } from '../models/torrent-result';
import { TrackerDomain } from '../models/tracker-domain';

@Injectable({
  providedIn: 'root',
})
export class YggService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://yggapi.eu';

  /**
   * Get list of torrents with optional filters
   */
  getTorrents(options?: {
    page?: number;
    q?: string;
    category_id?: number[];
    order_by?: OrderBy;
    per_page?: PerPage;
    season?: number;
    episode?: number;
    type?: 'movie' | 'tv';
    tmdb_id?: number;
  }): Observable<TorrentResult[]> {
    let params = new HttpParams();

    if (options) {
      if (options.page !== undefined) {
        params = params.set('page', options.page.toString());
      }
      if (options.q) {
        params = params.set('q', options.q);
      }
      if (options.category_id && options.category_id.length > 0) {
        params = params.set('category_id', options.category_id.join(','));
      }
      if (options.order_by) {
        params = params.set('order_by', options.order_by);
      }
      if (options.per_page) {
        params = params.set('per_page', options.per_page);
      }
      if (options.season !== undefined) {
        params = params.set('season', options.season.toString());
      }
      if (options.episode !== undefined) {
        params = params.set('episode', options.episode.toString());
      }
      if (options.type) {
        params = params.set('type', options.type);
      }
      if (options.tmdb_id !== undefined) {
        params = params.set('tmdb_id', options.tmdb_id.toString());
      }
    }

    return this.http.get<TorrentResult[]>(`${this.baseUrl}/torrents`, {
      params,
    });
  }

  /**
   * Get detailed information about a specific torrent
   */
  getTorrentDetails(torrentId: number): Observable<DetailTorrentResult> {
    return this.http.get<DetailTorrentResult>(
      `${this.baseUrl}/torrent/${torrentId}`
    );
  }

  /**
   * Download torrent file
   */
  downloadTorrent(
    torrentId: number,
    passkey: string,
    trackerDomain?: TrackerDomain
  ): Observable<Blob> {
    let params = new HttpParams().set('passkey', passkey);

    if (trackerDomain) {
      params = params.set('tracker_domain', trackerDomain);
    }

    return this.http.get(`${this.baseUrl}/torrent/${torrentId}/download`, {
      params,
      responseType: 'blob',
    });
  }
}
