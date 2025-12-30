import { Component, computed, inject } from '@angular/core';
import { GifsList } from '../../components/gifs-list/gifs-list';
import { Image } from '../../interfaces/gifs.interface';
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'app-trending',
  imports: [GifsList],
  templateUrl: './trending-page.html',
})
export default class Trending {
  gifsService = inject(GifsService);
  // gifsImages: Image[] = [
  //   {
  //     id: 1,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg',
  //     alt: 'Masonry image 1',
  //   },
  //   {
  //     id: 2,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg',
  //     alt: 'Masonry image 2',
  //   },
  //   {
  //     id: 3,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg',
  //     alt: 'Masonry image 3',
  //   },
  //   {
  //     id: 4,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg',
  //     alt: 'Masonry image 4',
  //   },
  //   {
  //     id: 5,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg',
  //     alt: 'Masonry image 5',
  //   },
  //   {
  //     id: 6,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg',
  //     alt: 'Masonry image 6',
  //   },
  //   {
  //     id: 7,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg',
  //     alt: 'Masonry image 7',
  //   },
  //   {
  //     id: 8,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-7.jpg',
  //     alt: 'Masonry image 8',
  //   },
  //   {
  //     id: 9,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg',
  //     alt: 'Masonry image 9',
  //   },
  //   {
  //     id: 10,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg',
  //     alt: 'Masonry image 10',
  //   },
  //   {
  //     id: 11,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg',
  //     alt: 'Masonry image 11',
  //   },
  //   {
  //     id: 12,
  //     src: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg',
  //     alt: 'Masonry image 12',
  //   },
  // ];
  gifs = computed(() => this.gifsService.trendingGifs());
}
