import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmService } from '../../services/film.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { DurationPipe } from '../../pipes/duration.pipe';
import { Film } from '../../models/film.model';

@Component({
  selector: 'app-film-details',
  imports: [DurationPipe],
  templateUrl: './film-details.html',
  styleUrl: './film-details.scss',
})
export class FilmDetails {
  private readonly router = inject(Router);
  private readonly filmService = inject(FilmService);
  private readonly breadcrumbService = inject(BreadcrumbService);

  readonly film: Film | undefined;

  constructor() {
    const id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));
    this.film = this.filmService.getFilmById(id);

    this.breadcrumbService.set([
      { label: 'Home', link: '/' },
      { label: this.film?.title ?? 'Film' },
    ]);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
