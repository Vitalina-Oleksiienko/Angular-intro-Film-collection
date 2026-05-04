import { Injectable, computed, signal } from '@angular/core';
import { Film } from '../models/film.model';
import { FILMS } from '../data/films.data';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly _films = signal<Film[]>(FILMS);

  readonly allFilms = this._films.asReadonly();

  readonly favorites = computed(() => this._films().filter((f) => f.isFavorite));

  getFilmById(id: number): Film | undefined {
    return this._films().find((f) => f.id === id);
  }

  toggleFavorite(id: number): void {
    this._films.update((films) =>
      films.map((f) => (f.id === id ? { ...f, favorite: !f.isFavorite } : f))
    );
  }
}
