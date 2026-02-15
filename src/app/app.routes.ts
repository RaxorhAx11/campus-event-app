import { Routes } from '@angular/router';

/**
 * Application Routes
 * - Home: Event list (default)
 * - Add: Create new event
 * - Edit: Modify existing event
 * - Event Details: View single event
 */
export const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  { path: 'events', loadComponent: () => import('./components/event-list/event-list.component').then(m => m.EventListComponent) },
  { path: 'add', loadComponent: () => import('./components/event-form/event-form.component').then(m => m.EventFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./components/event-form/event-form.component').then(m => m.EventFormComponent) },
  { path: 'events/:id', loadComponent: () => import('./components/event-detail/event-detail.component').then(m => m.EventDetailComponent) },
  { path: '**', redirectTo: '/events' }
];
