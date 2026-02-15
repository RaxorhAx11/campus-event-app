import { Injectable } from '@angular/core';
import { Event } from '../models/event.model';

/**
 * Event Service
 * Manages all event-related data operations (CRUD)
 * Uses a local array for mock data storage (no backend)
 */
@Injectable({
  providedIn: 'root'
})
export class EventService {
  // Local array to store events - acts as in-memory database
  private events: Event[] = [
    {
      id: 1,
      title: 'Tech Workshop: Introduction to Angular',
      description: 'Learn the basics of Angular framework for building modern web applications.',
      date: '2025-02-20',
      time: '10:00 AM',
      location: 'Main Auditorium, Building A',
      category: 'Workshop'
    },
    {
      id: 2,
      title: 'Career Fair 2025',
      description: 'Connect with top companies and explore internship opportunities.',
      date: '2025-02-25',
      time: '09:00 AM',
      location: 'Student Center',
      category: 'Career'
    },
    {
      id: 3,
      title: 'Cultural Festival',
      description: 'Celebrate diversity with food, music, and performances from around the world.',
      date: '2025-03-01',
      time: '04:00 PM',
      location: 'Central Lawn',
      category: 'Cultural'
    },
    {
      id: 4,
      title: 'Sports Day',
      description: 'Annual inter-department sports competition. All students welcome!',
      date: '2025-03-10',
      time: '08:00 AM',
      location: 'Sports Complex',
      category: 'Sports'
    },
    {
      id: 5,
      title: 'Guest Lecture: AI in Education',
      description: 'Renowned speaker discusses the future of artificial intelligence in learning.',
      date: '2025-03-15',
      time: '02:00 PM',
      location: 'Lecture Hall 101',
      category: 'Academic'
    }
  ];

  private nextId = 6;

  /**
   * Get all events
   */
  getEvents(): Event[] {
    return [...this.events];
  }

  /**
   * Get a single event by ID
   */
  getEventById(id: number): Event | undefined {
    return this.events.find(event => event.id === id);
  }

  /**
   * Add a new event
   */
  addEvent(event: Omit<Event, 'id'>): Event {
    const newEvent: Event = {
      ...event,
      id: this.nextId++
    };
    this.events.push(newEvent);
    return newEvent;
  }

  /**
   * Update an existing event
   */
  updateEvent(id: number, updatedEvent: Partial<Event>): Event | undefined {
    const index = this.events.findIndex(e => e.id === id);
    if (index === -1) return undefined;

    this.events[index] = { ...this.events[index], ...updatedEvent, id };
    return this.events[index];
  }

  /**
   * Delete an event by ID
   */
  deleteEvent(id: number): boolean {
    const index = this.events.findIndex(e => e.id === id);
    if (index === -1) return false;

    this.events.splice(index, 1);
    return true;
  }

  /**
   * Search events by title (case-insensitive)
   */
  searchByTitle(searchTerm: string): Event[] {
    if (!searchTerm.trim()) return this.getEvents();
    const term = searchTerm.toLowerCase();
    return this.events.filter(event =>
      event.title.toLowerCase().includes(term)
    );
  }

  /**
   * Filter events by date
   */
  filterByDate(date: string): Event[] {
    if (!date) return this.getEvents();
    return this.events.filter(event => event.date === date);
  }
}
