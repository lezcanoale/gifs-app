import { Gif } from '../interfaces/gifs.interface';
import { GipjhyItem } from '../interfaces/giphy.interfaces';

export class GifMapper {
  static mapGiphyItemToGif(item: GipjhyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  }

  static mapGiphyItemsToGifArray(items: GipjhyItem[]): Gif[] {
    return items.map(this.mapGiphyItemToGif);
  }
}
