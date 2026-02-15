import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

/**
 * Event List Component (Home)
 * Displays all events with search and date filter functionality
 */
@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  filteredEvents: Event[] = [];
  searchTerm = '';
  filterDate = '';

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  /**
   * Load all events from service
   */
  loadEvents(): void {
    this.events = this.eventService.getEvents();
    this.applyFilters();
  }

  /**
   * Apply search and date filters
   */
  applyFilters(): void {
    let result = this.events;

    // Filter by search term (title)
    if (this.searchTerm.trim()) {
      result = this.eventService.searchByTitle(this.searchTerm);
    }

    // Filter by date
    if (this.filterDate) {
      result = result.filter(e => e.date === this.filterDate);
    }

    this.filteredEvents = result;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onDateFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.filterDate = '';
    this.applyFilters();
  }

  /**
   * Delete event and refresh list
   */
  deleteEvent(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(id);
      this.loadEvents();
    }
  }
}
