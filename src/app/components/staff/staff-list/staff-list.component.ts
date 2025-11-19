import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StaffService } from '../../../services/staff.service';
import { Staff } from '../../../models/staff.model';

@Component({
  selector: 'app-staff-list',
  templateUrl: './staff-list.component.html',
  styleUrls: ['./staff-list.component.css']
})
export class StaffListComponent implements OnInit {
  staff: Staff[] = [];
  filteredStaff: Staff[] = [];
  searchTerm: string = '';
  roleFilter: string = 'ALL';
  loading = true;

  constructor(
    private staffService: StaffService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStaff();
  }

  loadStaff(): void {
    this.loading = true;
    this.staffService.getAllStaff().subscribe({
      next: (data) => {
        this.staff = data;
        this.filteredStaff = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading staff:', error);
        this.loading = false;
      }
    });
  }

  filterStaff(): void {
    let filtered = this.staff;

    if (this.roleFilter !== 'ALL') {
      filtered = filtered.filter(s => s.role === this.roleFilter);
    }

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s =>
        s.firstName.toLowerCase().includes(term) ||
        s.lastName.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term)
      );
    }

    this.filteredStaff = filtered;
  }

  editStaff(id: number): void {
    this.router.navigate(['/staff/edit', id]);
  }

  deleteStaff(id: number): void {
    if (confirm('Are you sure you want to delete this staff member?')) {
      this.staffService.deleteStaff(id).subscribe({
        next: () => {
          this.loadStaff();
        },
        error: (error) => {
          console.error('Error deleting staff:', error);
        }
      });
    }
  }

  addNewStaff(): void {
    this.router.navigate(['/staff/new']);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'ACTIVE': 'bg-success',
      'INACTIVE': 'bg-secondary',
      'ON_LEAVE': 'bg-warning'
    };
    return classes[status] || 'bg-secondary';
  }
}