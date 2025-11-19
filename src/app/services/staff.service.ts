import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Staff } from '../models/staff.model';

@Injectable({
  providedIn: 'root'
})
export class StaffService {
  private staff: Staff[] = [
    {
      id: 1,
      firstName: 'Robert',
      lastName: 'Manager',
      email: 'robert.m@hotel.com',
      phone: '+1234560001',
      role: 'MANAGER',
      department: 'Management',
      joinDate: '2020-01-15',
      salary: 75000,
      status: 'ACTIVE'
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Receptionist',
      email: 'sarah.r@hotel.com',
      phone: '+1234560002',
      role: 'RECEPTIONIST',
      department: 'Front Desk',
      joinDate: '2021-03-20',
      salary: 35000,
      status: 'ACTIVE'
    },
    {
      id: 3,
      firstName: 'Maria',
      lastName: 'Cleaner',
      email: 'maria.c@hotel.com',
      phone: '+1234560003',
      role: 'HOUSEKEEPING',
      department: 'Housekeeping',
      joinDate: '2022-05-10',
      salary: 28000,
      status: 'ACTIVE'
    },
    {
      id: 4,
      firstName: 'James',
      lastName: 'Tech',
      email: 'james.t@hotel.com',
      phone: '+1234560004',
      role: 'MAINTENANCE',
      department: 'Maintenance',
      joinDate: '2021-08-15',
      salary: 32000,
      status: 'ACTIVE'
    },
    {
      id: 5,
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@hotel.com',
      phone: '+1234560005',
      role: 'ADMIN',
      department: 'Administration',
      joinDate: '2019-01-01',
      salary: 85000,
      status: 'ACTIVE'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllStaff(): Observable<Staff[]> {
    return of(this.staff).pipe(delay(500));
  }

  getStaffById(id: number): Observable<Staff | undefined> {
    const staffMember = this.staff.find(s => s.id === id);
    return of(staffMember).pipe(delay(500));
  }

  createStaff(staff: Staff): Observable<Staff> {
    const newStaff = { ...staff, id: this.nextId++ };
    this.staff.push(newStaff);
    return of(newStaff).pipe(delay(500));
  }

  updateStaff(id: number, staff: Staff): Observable<Staff> {
    const index = this.staff.findIndex(s => s.id === id);
    if (index !== -1) {
      this.staff[index] = { ...staff, id };
      return of(this.staff[index]).pipe(delay(500));
    }
    return of(staff).pipe(delay(500));
  }

  deleteStaff(id: number): Observable<boolean> {
    const index = this.staff.findIndex(s => s.id === id);
    if (index !== -1) {
      this.staff.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}