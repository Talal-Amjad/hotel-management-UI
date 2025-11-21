import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HousekeepingService } from '../../../services/housekeeping.service';
import { RoomService } from '../../../services/room.service';
import { StaffService } from '../../../services/staff.service';
import { Room } from '../../../models/room.model';
import { Staff } from '../../../models/staff.model';

@Component({
  selector: 'app-housekeeping-form',
  templateUrl: './housekeeping-form.component.html',
  styleUrls: ['./housekeeping-form.component.css']
})
export class HousekeepingFormComponent implements OnInit {
  task: any = {
    status: 'PENDING',
    description: '',
    room: { id: 0 },
    staff: { id: 0 }
  };

  rooms: Room[] = [];
  staff: Staff[] = [];
  isEditMode = false;
  taskId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  taskStatuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

  constructor(
    private housekeepingService: HousekeepingService,
    private roomService: RoomService,
    private staffService: StaffService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadRooms();
    this.loadStaff();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.taskId = +params['id'];
        this.loadTask(this.taskId);
      }
    });
  }

  loadRooms(): void {
    this.roomService.getAllRooms().subscribe({
      next: (data) => {
        this.rooms = data;
      }
    });
  }

  loadStaff(): void {
    this.staffService.getAllStaff().subscribe({
      next: (data) => {
        this.staff = data;
      }
    });
  }

  loadTask(id: number): void {
    this.loading = true;
    this.housekeepingService.getTaskById(id).subscribe({
      next: (data) => {
        this.task = {
          taskDate: data.taskDate,
          status: data.status,
          description: data.description,
          room: { id: data.room?.id || 0 },
          staff: { id: data.staff?.id || 0 }
        };
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.taskId) {
      this.housekeepingService.updateTask(this.taskId, this.task).subscribe({
        next: () => {
          alert('Task updated successfully!');
          this.router.navigate(['/housekeeping']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      this.housekeepingService.createTask(this.task).subscribe({
        next: () => {
          alert('Task created successfully!');
          this.router.navigate(['/housekeeping']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/housekeeping']);
  }
}