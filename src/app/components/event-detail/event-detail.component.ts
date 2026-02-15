import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

/**
 * Event Detail Component
 * Displays full details of a single event
 */
@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.css'
})
export class EventDetailComponent implements OnInit {
  event: Event | undefined;
  eventId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    // Get event ID from route params
    const id = this.route.snapshot.paramMap.get('id');
    this.eventId = id ? +id : null;

    if (this.eventId) {
      this.event = this.eventService.getEventById(this.eventId);
      if (!this.event) {
        this.router.navigate(['/']);
      }
    }
  }

  deleteEvent(): void {
    if (this.eventId && confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(this.eventId);
      this.router.navigate(['/']);
    }
  }
}
