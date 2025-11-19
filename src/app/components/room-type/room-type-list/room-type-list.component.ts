import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoomTypeService } from '../../../services/room-type.service';
import { RoomType } from '../../../models/room-type.model';

@Component({
  selector: 'app-room-type-list',
  templateUrl: './room-type-list.component.html',
  styleUrls: ['./room-type-list.component.css']
})
export class RoomTypeListComponent implements OnInit {
  roomTypes: RoomType[] = [];
  loading = true;

  constructor(
    private roomTypeService: RoomTypeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRoomTypes();
  }

  loadRoomTypes(): void {
    this.loading = true;
    this.roomTypeService.getAllRoomTypes().subscribe({
      next: (data) => {
        this.roomTypes = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading room types:', error);
        this.loading = false;
      }
    });
  }

  editRoomType(id: number): void {
    this.router.navigate(['/room-types/edit', id]);
  }

  deleteRoomType(id: number): void {
    if (confirm('Are you sure you want to delete this room type?')) {
      this.roomTypeService.deleteRoomType(id).subscribe({
        next: () => {
          this.loadRoomTypes();
        },
        error: (error) => {
          console.error('Error deleting room type:', error);
        }
      });
    }
  }

  addNewRoomType(): void {
    this.router.navigate(['/room-types/new']);
  }
}