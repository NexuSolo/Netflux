import { Component, effect, inject, signal } from '@angular/core';
import { form, Field } from '@angular/forms/signals';
import { YggService } from '../../services/ygg.service';
import { TorrentResult } from '../../models/torrent-result';
import { firstValueFrom } from 'rxjs';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [Field, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  yggService = inject(YggService);

  YggModel = signal({q: '', episode: 0, season: 0});
  Yggform = form(this.YggModel);
  YggResult = signal<TorrentResult[]>([]);

  constructor() {
    effect(() => {
      console.log('Form changed:', this.YggResult());
    });
  }

  onSubmit() {
    const formValue = this.Yggform().value();
    firstValueFrom(this.yggService.getTorrents({q: formValue.q, episode: formValue.episode, season: formValue.season})).then(results => {
      this.YggResult.set(results);
    });
  }

  /**
   * Format bytes to human readable size
   */
  formatSize(bytes: number): string {
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
  }

  /**
   * Format date to human readable format
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
