import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../../services/room.service';
import { Room } from '../../../models/room.model';

@Component({
  selector: 'app-room-details',
  templateUrl: './room-details.component.html',
  styleUrls: ['./room-details.component.css']
})
export class RoomDetailsComponent implements OnInit {
  room: Room | null = null;
  loading = true;

  constructor(
    private roomService: RoomService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadRoom(id);
    });
  }

  loadRoom(id: number): void {
    this.loading = true;
    this.roomService.getRoomById(id).subscribe({
      next: (data) => {
        this.room = data || null;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading room:', error);
        this.loading = false;
      }
    });
  }

  editRoom(): void {
    if (this.room?.id) {
      this.router.navigate(['/rooms/edit', this.room.id]);
    }
  }

  deleteRoom(): void {
    if (this.room?.id && confirm('Are you sure you want to delete this room?')) {
      this.roomService.deleteRoom(this.room.id).subscribe({
        next: () => {
          alert('Room deleted successfully!');
          this.router.navigate(['/rooms']);
        },
        error: (error) => {
          console.error('Error deleting room:', error);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/rooms']);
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