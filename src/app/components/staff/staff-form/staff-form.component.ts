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
    role: 'Receptionist',
    hireDate: new Date().toISOString().split('T')[0]
  };

  isEditMode = false;
  staffId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  roles = ['Manager', 'Receptionist', 'Housekeeper', 'Maintenance', 'Chef', 'Security'];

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
    this.loading = true;
    this.staffService.getStaffById(id).subscribe({
      next: (data) => {
        this.staff = data;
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

    // Build payload without `hireDate` so backend will set it automatically
    const payload: any = {
      firstName: this.staff.firstName,
      lastName: this.staff.lastName,
      email: this.staff.email,
      phone: this.staff.phone,
      role: this.staff.role
    };

    if (this.isEditMode && this.staffId) {
      this.staffService.updateStaff(this.staffId, payload).subscribe({
        next: () => {
          alert('Staff updated successfully!');
          this.router.navigate(['/staff']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      this.staffService.createStaff(payload).subscribe({
        next: () => {
          alert('Staff created successfully!');
          this.router.navigate(['/staff']);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/staff']);
  }
}