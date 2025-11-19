import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../../services/room.service';
import { RoomTypeService } from '../../../services/room-type.service';
import { Room } from '../../../models/room.model';
import { RoomType } from '../../../models/room-type.model';

@Component({
  selector: 'app-room-form',
  templateUrl: './room-form.component.html',
  styleUrls: ['./room-form.component.css']
})
export class RoomFormComponent implements OnInit {
  room: Room = {
    roomNumber: '',
    roomTypeId: 0,
    floor: 1,
    status: 'AVAILABLE'
  };

  roomTypes: RoomType[] = [];
  isEditMode = false;
  roomId: number | null = null;
  submitted = false;

  constructor(
    private roomService: RoomService,
    private roomTypeService: RoomTypeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadRoomTypes();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.roomId = +params['id'];
        this.loadRoom(this.roomId);
      }
    });
  }

  loadRoomTypes(): void {
    this.roomTypeService.getAllRoomTypes().subscribe({
      next: (data) => {
        this.roomTypes = data;
      }
    });
  }

  loadRoom(id: number): void {
    this.roomService.getRoomById(id).subscribe({
      next: (data) => {
        if (data) {
          this.room = data;
        }
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.roomId) {
      this.roomService.updateRoom(this.roomId, this.room).subscribe({
        next: () => {
          alert('Room updated successfully!');
          this.router.navigate(['/rooms']);
        },
        error: (error) => {
          console.error('Error updating room:', error);
        }
      });
    } else {
      this.roomService.createRoom(this.room).subscribe({
        next: () => {
          alert('Room created successfully!');
          this.router.navigate(['/rooms']);
        },
        error: (error) => {
          console.error('Error creating room:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/rooms']);
  }
}