import { Component, computed, inject, signal } from '@angular/core';
import { FilmCard } from '../../components/film-card/film-card';
import { AutofocusDirective } from '../../directives/autofocus.directive';
import { FilmService } from '../../services/film.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-home',
  imports: [FilmCard, AutofocusDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly filmService = inject(FilmService);
  private readonly breadcrumbService = inject(BreadcrumbService);

  readonly searchQuery = signal('');

  readonly filteredFilms = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.filmService.allFilms();
    return this.filmService.allFilms().filter((f) =>
      f.title.toLowerCase().includes(query)
    );
  });

  constructor() {
    this.breadcrumbService.set([{ label: 'Home' }]);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  onToggleFavorite(id: number): void {
    this.filmService.toggleFavorite(id);
  }
}
