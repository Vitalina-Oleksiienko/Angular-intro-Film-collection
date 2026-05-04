import { Injectable, signal } from '@angular/core';
import { Breadcrumb } from '../models/film.model';

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  readonly breadcrumbs = signal<Breadcrumb[]>([{ label: 'Home' }]);

  set(crumbs: Breadcrumb[]): void {
    this.breadcrumbs.set(crumbs);
  }
}
