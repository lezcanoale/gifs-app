import { Component, inject, input, viewChild, ElementRef } from '@angular/core';
import { GifsService } from '../../services/gifs.service';
import { GifsListItem } from '../gifs-list-item/gifs-list-item';
import { Gif, Image } from '../../interfaces/gifs.interface';

@Component({
  selector: 'app-gifs-list',
  imports: [GifsListItem],
  templateUrl: './gifs-list.html',
})
export class GifsList {
  public gifsService = inject(GifsService);
  gifs = input.required<Gif[]>();
  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  onScroll(event: Event) {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    if (!scrollDiv) return;
    //Medida de cuanto scroll hicimos
    const scrollTop = scrollDiv.scrollTop;
    //
    const clientHeight = scrollDiv.clientHeight;
    const scrollHeight = scrollDiv.scrollHeight;
    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight;
    if (isAtBottom) {
      console.log('[Page] ', this.gifsService.trendingPage());
      this.gifsService.loadTrendingGifs();
    }
    console.log('isAtBottom', isAtBottom);
  }
}
