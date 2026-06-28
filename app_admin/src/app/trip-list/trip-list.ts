import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripData, Trip } from '../services/trip-data';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripList implements OnInit {
  trips: Trip[] = [];
  selectedTrip: Trip | null = null;
  message = '';

  constructor(private tripData: TripData) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
      },
      error: (err) => {
        console.error('Error loading trips:', err);
        this.message = 'Could not load trips.';
      }
    });
  }

  editTrip(trip: Trip): void {
    this.selectedTrip = { ...trip };
    this.message = '';
  }

  saveTrip(): void {
    if (!this.selectedTrip) {
      return;
    }

    this.tripData.updateTrip(this.selectedTrip).subscribe({
      next: (updatedTrip) => {
        this.message = `${updatedTrip.name} updated successfully.`;
        this.selectedTrip = null;
        this.loadTrips();
      },
      error: (err) => {
        console.error('Error updating trip:', err);
        this.message = 'Update failed. Make sure you are logged in.';
      }
    });
  }

  deleteTrip(code: string): void {
    if (!confirm('Delete this trip?')) {
      return;
    }

    this.tripData.deleteTrip(code).subscribe({
      next: () => {
        this.message = 'Trip deleted successfully.';
        this.loadTrips();
      },
      error: (err) => {
        console.error('Error deleting trip:', err);
        this.message = 'Delete failed. Make sure you are logged in.';
      }
    });
  }

  cancelEdit(): void {
    this.selectedTrip = null;
    this.message = '';
  }
}