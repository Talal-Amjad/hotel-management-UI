import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoomService } from '../../../services/room.service';
import { Room } from '../../../models/room.model';

@Component({
  selector: 'app-room-list',
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.css']
})
export class RoomListComponent implements OnInit {
  rooms: Room[] = [];
  filteredRooms: Room[] = [];
  searchTerm: string = '';
  statusFilter: string = 'ALL';
  loading = true;
  errorMessage = '';

  constructor(
    private roomService: RoomService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.roomService.getAllRooms().subscribe({
      next: (data) => {
        console.log('✅ Rooms loaded:', data);
        this.rooms = data;
        this.filteredRooms = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error loading rooms:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  filterRooms(): void {
    let filtered = this.rooms;

    if (this.statusFilter !== 'ALL') {
      filtered = filtered.filter(r => r.status === this.statusFilter);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(r =>
        r.roomNumber.toLowerCase().includes(term) ||
        r.roomType?.typeName.toLowerCase().includes(term)
      );
    }

    this.filteredRooms = filtered;
  }

  viewRoom(id: number): void {
    this.router.navigate(['/rooms', id]);
  }

  editRoom(id: number): void {
    this.router.navigate(['/rooms/edit', id]);
  }

  deleteRoom(id: number): void {
    if (confirm('Are you sure you want to delete this room?')) {
      this.roomService.deleteRoom(id).subscribe({
        next: (response) => {
          console.log('✅ Room deleted:', response);
          alert('Room deleted successfully!');
          this.loadRooms();
        },
        error: (error) => {
          console.error('❌ Error deleting room:', error);
          alert('Error: ' + error.message);
        }
      });
    }
  }

  addNewRoom(): void {
    this.router.navigate(['/rooms/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'AVAILABLE': 'bg-success',
      'OCCUPIED': 'bg-danger',
      'MAINTENANCE': 'bg-warning',
      'RESERVED': 'bg-info'
    };
    return classes[status] || 'bg-secondary';
  }
}