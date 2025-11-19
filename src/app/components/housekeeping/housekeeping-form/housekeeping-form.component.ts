import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HousekeepingService } from '../../../services/housekeeping.service';
import { RoomService } from '../../../services/room.service';
import { StaffService } from '../../../services/staff.service';
import { HousekeepingTask } from '../../../models/housekeeping.model';
import { Room } from '../../../models/room.model';
import { Staff } from '../../../models/staff.model';

@Component({
  selector: 'app-housekeeping-form',
  templateUrl: './housekeeping-form.component.html',
  styleUrls: ['./housekeeping-form.component.css']
})
export class HousekeepingFormComponent implements OnInit {
  task: HousekeepingTask = {
    roomId: 0,
    staffId: 0,
    taskType: 'CLEANING',
    status: 'PENDING',
    priority: 'MEDIUM',
    assignedDate: new Date().toISOString().split('T')[0],
    notes: ''
  };

  rooms: Room[] = [];
  staff: Staff[] = [];
  isEditMode = false;
  taskId: number | null = null;
  submitted = false;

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
    this.housekeepingService.getTaskById(id).subscribe({
      next: (data) => {
        if (data) {
          this.task = data;
        }
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.taskId) {
      this.housekeepingService.updateTask(this.taskId, this.task).subscribe({
        next: () => {
          alert('Task updated successfully!');
          this.router.navigate(['/housekeeping']);
        },
        error: (error) => {
          console.error('Error updating task:', error);
        }
      });
    } else {
      this.housekeepingService.createTask(this.task).subscribe({
        next: () => {
          alert('Task created successfully!');
          this.router.navigate(['/housekeeping']);
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/housekeeping']);
  }
}