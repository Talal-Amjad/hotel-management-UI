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
    this.guestService.getGuestById(id).subscribe({
      next: (data) => {
        this.guest = data || null;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading guest:', error);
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
        next: () => {
          alert('Guest deleted successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('Error deleting guest:', error);
          alert('Error deleting guest');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/guests']);
  }
}