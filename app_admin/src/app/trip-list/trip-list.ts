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
    this.tripData.getTrips().subscribe((data) => {
      this.trips = data;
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

    this.tripData.updateTrip(this.selectedTrip).subscribe((updatedTrip) => {
      this.message = `${updatedTrip.name} updated successfully.`;
      this.selectedTrip = null;
      this.loadTrips();
    });
  }

  cancelEdit(): void {
    this.selectedTrip = null;
  }
}