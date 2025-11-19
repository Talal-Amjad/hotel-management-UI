import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { HousekeepingTask } from '../models/housekeeping.model';

@Injectable({
  providedIn: 'root'
})
export class HousekeepingService {
  private tasks: HousekeepingTask[] = [
    {
      id: 1,
      roomId: 1,
      roomNumber: '101',
      staffId: 3,
      staffName: 'Maria Cleaner',
      taskType: 'CLEANING',
      status: 'COMPLETED',
      priority: 'MEDIUM',
      assignedDate: '2024-05-28',
      completedDate: '2024-05-28',
      notes: 'Regular cleaning completed'
    },
    {
      id: 2,
      roomId: 2,
      roomNumber: '102',
      staffId: 3,
      staffName: 'Maria Cleaner',
      taskType: 'CLEANING',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      assignedDate: '2024-05-29',
      notes: 'Deep cleaning required'
    },
    {
      id: 3,
      roomId: 4,
      roomNumber: '202',
      staffId: 4,
      staffName: 'James Tech',
      taskType: 'MAINTENANCE',
      status: 'PENDING',
      priority: 'URGENT',
      assignedDate: '2024-05-29',
      notes: 'AC repair needed'
    },
    {
      id: 4,
      roomId: 3,
      roomNumber: '201',
      staffId: 3,
      staffName: 'Maria Cleaner',
      taskType: 'INSPECTION',
      status: 'COMPLETED',
      priority: 'LOW',
      assignedDate: '2024-05-27',
      completedDate: '2024-05-27',
      notes: 'Routine inspection passed'
    },
    {
      id: 5,
      roomId: 5,
      roomNumber: '301',
      staffId: 3,
      staffName: 'Maria Cleaner',
      taskType: 'LAUNDRY',
      status: 'PENDING',
      priority: 'MEDIUM',
      assignedDate: '2024-05-29',
      notes: 'Collect and replace linens'
    }
  ];

  private nextId = 6;

  constructor() { }

  getAllTasks(): Observable<HousekeepingTask[]> {
    return of(this.tasks).pipe(delay(500));
  }

  getTaskById(id: number): Observable<HousekeepingTask | undefined> {
    const task = this.tasks.find(t => t.id === id);
    return of(task).pipe(delay(500));
  }

  createTask(task: HousekeepingTask): Observable<HousekeepingTask> {
    const newTask = { ...task, id: this.nextId++ };
    this.tasks.push(newTask);
    return of(newTask).pipe(delay(500));
  }

  updateTask(id: number, task: HousekeepingTask): Observable<HousekeepingTask> {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks[index] = { ...task, id };
      return of(this.tasks[index]).pipe(delay(500));
    }
    return of(task).pipe(delay(500));
  }

  deleteTask(id: number): Observable<boolean> {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return of(true).pipe(delay(500));
    }
    return of(false).pipe(delay(500));
  }
}