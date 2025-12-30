import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsSearchHistoryList } from '../../gifs-search-history-list/gifs-search-history-list';

interface MenuOption {
  icon: string;
  label: string;
  router: string;
  sublabel: string;
}

@Component({
  selector: 'app-gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive, GifsSearchHistoryList],
  templateUrl: './gifs-side-menu-options.html',
})
export class GifsSideMenuOptions {
  menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-line',
      label: 'Trending',
      sublabel: 'Gifs Populares',
      router: '/dashboard/trending',
    },
    {
      icon: 'fa-solid fa-search',
      label: 'Search',
      sublabel: 'Buscador',
      router: '/dashboard/search',
    },
  ];
}
