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
    address: ''
  };

  isEditMode = false;
  guestId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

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
        console.log('✅ Guest loaded:', data);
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

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.guestId) {
      this.guestService.updateGuest(this.guestId, this.guest).subscribe({
        next: (response) => {
          console.log('✅ Guest updated:', response);
          alert('Guest updated successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('❌ Error updating guest:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      this.guestService.createGuest(this.guest).subscribe({
        next: (response) => {
          console.log('✅ Guest created:', response);
          alert('Guest created successfully!');
          this.router.navigate(['/guests']);
        },
        error: (error) => {
          console.error('❌ Error creating guest:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/guests']);
  }
}