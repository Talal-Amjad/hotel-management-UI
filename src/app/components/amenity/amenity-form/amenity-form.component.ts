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
    name: '',
    description: '',
    icon: 'bi-star'
  };

  isEditMode = false;
  amenityId: number | null = null;
  submitted = false;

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
    this.amenityService.getAmenityById(id).subscribe({
      next: (data) => {
        if (data) {
          this.amenity = data;
        }
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.amenityId) {
      this.amenityService.updateAmenity(this.amenityId, this.amenity).subscribe({
        next: () => {
          alert('Amenity updated successfully!');
          this.router.navigate(['/amenities']);
        },
        error: (error) => {
          console.error('Error updating amenity:', error);
        }
      });
    } else {
      this.amenityService.createAmenity(this.amenity).subscribe({
        next: () => {
          alert('Amenity created successfully!');
          this.router.navigate(['/amenities']);
        },
        error: (error) => {
          console.error('Error creating amenity:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/amenities']);
  }
}