import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AmenityService } from '../../../services/amenity.service';
import { Amenity } from '../../../models/amenity.model';

@Component({
  selector: 'app-amenity-list',
  templateUrl: './amenity-list.component.html',
  styleUrls: ['./amenity-list.component.css']
})
export class AmenityListComponent implements OnInit {
  amenities: Amenity[] = [];
  loading = true;

  constructor(
    private amenityService: AmenityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAmenities();
  }

  loadAmenities(): void {
    this.loading = true;
    this.amenityService.getAllAmenities().subscribe({
      next: (data) => {
        this.amenities = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading amenities:', error);
        this.loading = false;
      }
    });
  }

  editAmenity(id: number): void {
    this.router.navigate(['/amenities/edit', id]);
  }

  deleteAmenity(id: number): void {
    if (confirm('Are you sure you want to delete this amenity?')) {
      this.amenityService.deleteAmenity(id).subscribe({
        next: () => {
          this.loadAmenities();
        },
        error: (error) => {
          console.error('Error deleting amenity:', error);
        }
      });
    }
  }

  addNewAmenity(): void {
    this.router.navigate(['/amenities/new']);
  }
}