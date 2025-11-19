import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffService } from '../../../services/staff.service';
import { Staff } from '../../../models/staff.model';

@Component({
  selector: 'app-staff-form',
  templateUrl: './staff-form.component.html',
  styleUrls: ['./staff-form.component.css']
})
export class StaffFormComponent implements OnInit {
  staff: Staff = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'RECEPTIONIST',
    department: '',
    joinDate: new Date().toISOString().split('T')[0],
    salary: 0,
    status: 'ACTIVE'
  };

  isEditMode = false;
  staffId: number | null = null;
  submitted = false;

  constructor(
    private staffService: StaffService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.staffId = +params['id'];
        this.loadStaff(this.staffId);
      }
    });
  }

  loadStaff(id: number): void {
    this.staffService.getStaffById(id).subscribe({
      next: (data) => {
        if (data) {
          this.staff = data;
        }
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.isEditMode && this.staffId) {
      this.staffService.updateStaff(this.staffId, this.staff).subscribe({
        next: () => {
          alert('Staff updated successfully!');
          this.router.navigate(['/staff']);
        },
        error: (error) => {
          console.error('Error updating staff:', error);
        }
      });
    } else {
      this.staffService.createStaff(this.staff).subscribe({
        next: () => {
          alert('Staff created successfully!');
          this.router.navigate(['/staff']);
        },
        error: (error) => {
          console.error('Error creating staff:', error);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/staff']);
  }
}