import { Component, inject, input, viewChild, ElementRef, AfterViewInit } from '@angular/core';
import { GifsService } from '../../services/gifs.service';
import { GifsListItem } from '../gifs-list-item/gifs-list-item';
import { Gif, Image } from '../../interfaces/gifs.interface';
import { ScrollStateService } from '../../shared/scroll-state.service';

@Component({
  selector: 'app-gifs-list',
  imports: [GifsListItem],
  templateUrl: './gifs-list.html',
})
export class GifsList implements AfterViewInit {
  public gifsService = inject(GifsService);
  gifs = input.required<Gif[]>();
  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');
  scrollStateService = inject(ScrollStateService);

  ngAfterViewInit(): void {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    if (!scrollDiv) return;

    scrollDiv.scrollTop = this.scrollStateService.trendingScrollState();
  }

  onScroll(event: Event) {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    if (!scrollDiv) return;
    //Medida de cuanto scroll hicimos
    const scrollTop = scrollDiv.scrollTop;
    this.scrollStateService.trendingScrollState.set(scrollTop);
    //
    const clientHeight = scrollDiv.clientHeight;
    const scrollHeight = scrollDiv.scrollHeight;
    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight;
    if (isAtBottom) {
      this.gifsService.loadTrendingGifs();
    }
  }
}
