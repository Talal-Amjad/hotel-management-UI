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
  errorMessage = '';

  constructor(
    private amenityService: AmenityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAmenities();
  }

  loadAmenities(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.amenityService.getAllAmenities().subscribe({
      next: (data) => {
        console.log('✅ Amenities loaded:', data);
        this.amenities = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading amenities:', error);
        this.errorMessage = error.message;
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
        next: (response) => {
          console.log('✅ Amenity deleted:', response);
          alert('Amenity deleted successfully!');
          this.loadAmenities();
        },
        error: (error) => {
          console.error('❌ Error deleting amenity:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  addNewAmenity(): void {
    this.router.navigate(['/amenities/new']);
  }

  getIcon(amenityName: string): string {
    // Map amenity names to Bootstrap icons
    const iconMap: { [key: string]: string } = {
      'WiFi': 'bi-wifi',
      'Air Conditioning': 'bi-snow',
      'Mini Bar': 'bi-cup-straw',
      'TV': 'bi-tv',
      'Safe': 'bi-shield-lock',
      'Telephone': 'bi-telephone',
      'Room Service': 'bi-bell',
      'Gym': 'bi-heart-pulse',
      'Swimming Pool': 'bi-water',
      'Parking': 'bi-p-square'
    };
    
    return iconMap[amenityName] || 'bi-star';
  }
}