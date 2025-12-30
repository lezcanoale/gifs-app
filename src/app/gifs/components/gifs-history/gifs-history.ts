import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { GifsList } from '../gifs-list/gifs-list';
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'app-gifs-history',
  imports: [GifsList],
  templateUrl: './gifs-history.html',
})
export default class GifsHistory {
  gifsService = inject(GifsService);
  query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])));
  gifsList = computed(() => this.gifsService.gifsByHistoryKey(this.query()));
}
