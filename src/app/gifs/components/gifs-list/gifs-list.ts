import { Component, computed, inject, input } from '@angular/core';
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
  // public groupedImages = computed(() => {
  //   const images = this.gifsService.images();
  //   const groups = [];
  //   for (let i = 0; i < images.length; i += 3) {
  //     groups.push(images.slice(i, i + 3));
  //   }
  //   return groups;
  // });
}
