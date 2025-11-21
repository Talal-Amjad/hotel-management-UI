import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomTypeService } from '../../../services/room-type.service';
import { RoomType } from '../../../models/room-type.model';

@Component({
  selector: 'app-room-type-form',
  templateUrl: './room-type-form.component.html',
  styleUrls: ['./room-type-form.component.css']
})
export class RoomTypeFormComponent implements OnInit {
  roomType: RoomType = {
    typeName: '',
    description: '',
    basePrice: 0,
    maxOccupancy: 1
  };

  isEditMode = false;
  roomTypeId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  constructor(
    private roomTypeService: RoomTypeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.roomTypeId = +params['id'];
        this.loadRoomType(this.roomTypeId);
      }
    });
  }

  loadRoomType(id: number): void {
    this.loading = true;
    this.roomTypeService.getRoomTypeById(id).subscribe({
      next: (data) => {
        console.log('✅ Room type loaded:', data);
        this.roomType = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading room type:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.roomTypeId) {
      // UPDATE
      this.roomTypeService.updateRoomType(this.roomTypeId, this.roomType).subscribe({
        next: (response) => {
          console.log('✅ Room type updated:', response);
          alert('Room type updated successfully!');
          this.router.navigate(['/room-types']);
        },
        error: (error) => {
          console.error('❌ Error updating room type:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      // CREATE
      this.roomTypeService.createRoomType(this.roomType).subscribe({
        next: (response) => {
          console.log('✅ Room type created:', response);
          alert('Room type created successfully!');
          this.router.navigate(['/room-types']);
        },
        error: (error) => {
          console.error('❌ Error creating room type:', error);
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/room-types']);
  }
}