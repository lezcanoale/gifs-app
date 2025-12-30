import { Component, inject, signal } from '@angular/core';
import { GifsList } from '../../components/gifs-list/gifs-list';
import { GifsService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gifs.interface';

@Component({
  selector: 'app-search',
  imports: [GifsList],
  templateUrl: './search-page.html',
})
export default class Search {
  gifsService = inject(GifsService);
  searchGifsList = signal<Gif[]>([]);
  searchGifsLoading = signal(true);
  onSearch(query: string) {
    this.gifsService.searchGifs(query).subscribe((resp) => {
      this.searchGifsList.set(resp);
    });
  }
}
