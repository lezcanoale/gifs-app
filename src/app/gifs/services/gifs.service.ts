import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Gif } from '../interfaces/gifs.interface';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GifsService {
  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(false);
  trendingPage = signal(0);

  searchHistory = signal<Record<string, Gif[]>>({});
  searchHistoryKeys = computed(() => {
    return Object.keys(this.searchHistory());
  });

  constructor() {
    this.loadTrendingGifs();
    this.loadGifsHistoryFromLocal();
  }

  saveGifsToLocal = effect(() => {
    localStorage.setItem('gifsHistory', JSON.stringify(this.searchHistory()));
  });

  loadGifsHistoryFromLocal() {
    const stored = localStorage.getItem('gifsHistory');
    if (stored) {
      this.searchHistory.set(JSON.parse(stored));
    }
  }

  loadTrendingGifs(page?: number) {
    if (this.trendingGifsLoading()) return;

    this.trendingGifsLoading.set(true);

    this.http
      .get<GiphyResponse>(`${environment.apiGiphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.gifsApiKey,
          limit: 20,
          offSet: this.trendingPage() * 20,
        },
      })
      .subscribe((resp) => {
        this.trendingGifsLoading.set(false);
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
        this.trendingGifs.update((currentGifs) => [...currentGifs, ...gifs]);
        this.trendingPage.update((currentPage) => currentPage + 1);
      });
  }

  searchGifs(query: string) {
    //Observable
    return this.http
      .get<GiphyResponse>(`${environment.apiGiphyUrl}/gifs/search`, {
        params: {
          q: query,
          api_key: environment.gifsApiKey,
          limit: 20,
        },
      })
      .pipe(
        //OPERADORES DE RXJS
        //tap((resp)=>console.log('tap1')); para efectos secundarios
        //tap((resp)=>console.log('tap2'));
        //tap((resp)=>console.log('tap3'));
        //en ese orden se va ir disparando los efectos
        map(({ data }) => data),
        map((items) => GifMapper.mapGiphyItemsToGifArray(items)),
        tap((items) => {
          this.searchHistory.update((history) => ({ ...history, [query.toLowerCase()]: items }));
        })
        // tap((_) => localStorage.setItem('gifsHistory', JSON.stringify(this.searchHistory())))
      );
    // el problema de usar el suscribe es que no se puede retornar a la funcion o método principal, entonces se usan los pipes
    // .subscribe((resp) => {
    //   this.searchGifsLoading.set(false);
    //   const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
    //   this.searchGifsList.set(gifs);
    // });
  }

  gifsByHistoryKey(query: string): Gif[] {
    return this.searchHistory()[query];
  }

  trendingGifGroup = computed(() => {
    const groups = [];
    for (let index = 0; index < this.trendingGifs().length; index += 3) {
      groups.push(this.trendingGifs().slice(index, index + 3));
    }
    return groups;
  });
}
