import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AmenityService } from '../../../services/amenity.service';
import { Amenity } from '../../../models/amenity.model';

@Component({
  selector: 'app-amenity-form',
  templateUrl: './amenity-form.component.html',
  styleUrls: ['./amenity-form.component.css']
})
export class AmenityFormComponent implements OnInit {
  amenity: Amenity = {
    amenityName: '',
    description: ''
  };

  isEditMode = false;
  amenityId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  // Common amenity names for dropdown
  commonAmenities: string[] = [
    'WiFi',
    'Air Conditioning',
    'Mini Bar',
    'TV',
    'Safe',
    'Telephone',
    'Room Service',
    'Gym',
    'Swimming Pool',
    'Parking',
    'Breakfast',
    'Laundry',
    'Hair Dryer',
    'Iron',
    'Coffee Maker'
  ];

  constructor(
    private amenityService: AmenityService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.amenityId = +params['id'];
        this.loadAmenity(this.amenityId);
      }
    });
  }

  loadAmenity(id: number): void {
    this.loading = true;
    this.amenityService.getAmenityById(id).subscribe({
      next: (data) => {
        console.log('✅ Amenity loaded:', data);
        this.amenity = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading amenity:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.amenityId) {
      // UPDATE
      this.amenityService.updateAmenity(this.amenityId, this.amenity).subscribe({
        next: (response) => {
          console.log('✅ Amenity updated:', response);
          alert('Amenity updated successfully!');
          this.router.navigate(['/amenities']);
        },
        error: (error) => {
          console.error('❌ Error updating amenity:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      // CREATE
      this.amenityService.createAmenity(this.amenity).subscribe({
        next: (response) => {
          console.log('✅ Amenity created:', response);
          alert('Amenity created successfully!');
          this.router.navigate(['/amenities']);
        },
        error: (error) => {
          console.error('❌ Error creating amenity:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/amenities']);
  }
}