import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuestService } from '../../../services/guest.service';
import { Guest } from '../../../models/guest.model';

@Component({
  selector: 'app-guest-list',
  templateUrl: './guest-list.component.html',
  styleUrls: ['./guest-list.component.css']
})
export class GuestListComponent implements OnInit {
  guests: Guest[] = [];
  filteredGuests: Guest[] = [];
  searchTerm: string = '';
  loading = true;
  errorMessage = '';

  constructor(
    private guestService: GuestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadGuests();
  }

  loadGuests(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.guestService.getAllGuests().subscribe({
      next: (data) => {
        console.log('✅ Guests loaded:', data);
        this.guests = data;
        this.filteredGuests = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading guests:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  searchGuests(): void {
    if (!this.searchTerm) {
      this.filteredGuests = this.guests;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredGuests = this.guests.filter(guest =>
      guest.firstName.toLowerCase().includes(term) ||
      guest.lastName.toLowerCase().includes(term) ||
      guest.email.toLowerCase().includes(term) ||
      guest.phone.includes(term)
    );
  }

  viewGuest(id: number): void {
    this.router.navigate(['/guests', id]);
  }

  editGuest(id: number): void {
    this.router.navigate(['/guests/edit', id]);
  }

  deleteGuest(id: number): void {
    if (confirm('Are you sure you want to delete this guest?')) {
      this.guestService.deleteGuest(id).subscribe({
        next: (response) => {
          console.log('✅ Guest deleted:', response);
          alert('Guest deleted successfully!');
          this.loadGuests(); 
        },
        error: (error) => {
          console.error('❌ Error deleting guest:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  addNewGuest(): void {
    this.router.navigate(['/guests/new']);
  }
}