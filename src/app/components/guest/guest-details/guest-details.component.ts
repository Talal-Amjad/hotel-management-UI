import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GuestService } from '../../../services/guest.service';
import { Guest } from '../../../models/guest.model';

@Component({
  selector: 'app-guest-details',
  templateUrl: './guest-details.component.html',
  styleUrls: ['./guest-details.component.css']
})
export class GuestDetailsComponent implements OnInit {
  guest: Guest | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private guestService: GuestService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadGuest(id);
    });
  }

  loadGuest(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.guestService.getGuestById(id).subscribe({
      next: (data) => {
        console.log('✅ Guest details loaded:', data);
        this.guest = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading guest:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  editGuest(): void {
    if (this.guest?.id) {
      this.router.navigate(['/guests/edit', this.guest.id]);
    }
  }

  deleteGuest(): void {
    if (this.guest?.id && confirm('Are you sure you want to delete this guest?')) {
      this.guestService.deleteGuest(this.guest.id).subscribe({
        next: (response) => {
          console.log('✅ Guest deleted:', response);
          alert('Guest deleted successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('❌ Error deleting guest:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/guests']);
  }
}