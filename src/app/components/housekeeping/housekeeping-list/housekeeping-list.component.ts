import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HousekeepingService } from '../../../services/housekeeping.service';
import { HousekeepingTask } from '../../../models/housekeeping.model';

@Component({
  selector: 'app-housekeeping-list',
  templateUrl: './housekeeping-list.component.html',
  styleUrls: ['./housekeeping-list.component.css']
})
export class HousekeepingListComponent implements OnInit {
  tasks: HousekeepingTask[] = [];
  filteredTasks: HousekeepingTask[] = [];
  searchTerm: string = '';
  statusFilter: string = 'ALL';
  loading = true;

  constructor(
    private housekeepingService: HousekeepingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.housekeepingService.getAllTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.filteredTasks = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.loading = false;
      }
    });
  }

  filterTasks(): void {
    let filtered = this.tasks;

    if (this.statusFilter !== 'ALL') {
      filtered = filtered.filter(t => t.status === this.statusFilter);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(t =>
        t.roomNumber?.toLowerCase().includes(term) ||
        t.staffName?.toLowerCase().includes(term)
      );
    }

    this.filteredTasks = filtered;
  }

  editTask(id: number): void {
    this.router.navigate(['/housekeeping/edit', id]);
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.housekeepingService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  addNewTask(): void {
    this.router.navigate(['/housekeeping/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'PENDING': 'bg-warning',
      'IN_PROGRESS': 'bg-info',
      'COMPLETED': 'bg-success',
      'CANCELLED': 'bg-danger'
    };
    return classes[status] || 'bg-secondary';
  }

  getPriorityBadgeClass(priority: string): string {
    const classes: any = {
      'LOW': 'bg-secondary',
      'MEDIUM': 'bg-info',
      'HIGH': 'bg-warning',
      'URGENT': 'bg-danger'
    };
    return classes[priority] || 'bg-secondary';
  }
}