import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GuestService } from '../../../services/guest.service';
import { Guest } from '../../../models/guest.model';

@Component({
  selector: 'app-guest-form',
  templateUrl: './guest-form.component.html',
  styleUrls: ['./guest-form.component.css']
})
export class GuestFormComponent implements OnInit {
  guest: Guest = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    passportNumber: '',
    dateOfBirth: ''
  };

  isEditMode = false;
  guestId: number | null = null;
  loading = false;
  submitted = false;

  constructor(
    private guestService: GuestService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.guestId = +params['id'];
        this.loadGuest(this.guestId);
      }
    });
  }

  loadGuest(id: number): void {
    this.loading = true;
    this.guestService.getGuestById(id).subscribe({
      next: (data) => {
        if (data) {
          this.guest = data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading guest:', error);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.guestId) {
      this.guestService.updateGuest(this.guestId, this.guest).subscribe({
        next: () => {
          alert('Guest updated successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('Error updating guest:', error);
          alert('Error updating guest');
        }
      });
    } else {
      this.guestService.createGuest(this.guest).subscribe({
        next: () => {
          alert('Guest created successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('Error creating guest:', error);
          alert('Error creating guest');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/guests']);
  }
}