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
    capacity: 1
  };

  isEditMode = false;
  roomTypeId: number | null = null;
  submitted = false;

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
    this.roomTypeService.getRoomTypeById(id).subscribe({
      next: (data) => {
        if (data) {
          this.roomType = data;
        }
      },
      error: (error) => {
        console.error('Error loading room type:', error);
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.roomTypeId) {
      this.roomTypeService.updateRoomType(this.roomTypeId, this.roomType).subscribe({
        next: () => {
          alert('Room type updated successfully!');
          this.router.navigate(['/room-types']);
        },
        error: (error) => {
          console.error('Error updating room type:', error);
        }
      });
    } else {
      this.roomTypeService.createRoomType(this.roomType).subscribe({
        next: () => {
          alert('Room type created successfully!');
          this.router.navigate(['/room-types']);
        },
        error: (error) => {
          console.error('Error creating room type:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/room-types']);
  }
}