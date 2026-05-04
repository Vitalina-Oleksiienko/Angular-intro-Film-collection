import { Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Film } from '../../models/film.model';

@Component({
  selector: 'app-film-card',
  templateUrl: './film-card.html',
  styleUrl: './film-card.scss',
})
export class FilmCard {
  film = input.required<Film>();
  favoriteToggle = output<number>();

  private readonly router = inject(Router);

  navigate(): void {
    this.router.navigate(['/film', this.film().id]);
  }

  onToggleFavorite(event: Event): void {
    event.stopPropagation();
    this.favoriteToggle.emit(this.film().id);
  }
}
