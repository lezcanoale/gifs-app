import { Component, inject } from '@angular/core';
import { GifsService } from '../../services/gifs.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-gifs-search-history-list',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-search-history-list.html',
})
export class GifsSearchHistoryList {
  gifsService = inject(GifsService);
}
