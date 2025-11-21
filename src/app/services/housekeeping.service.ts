import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { HousekeepingTask } from '../models/housekeeping.model';

@Injectable({
  providedIn: 'root'
})
export class HousekeepingService {
  private apiUrl = `${environment.apiUrl}/housekeeping`;

  constructor(private http: HttpClient) {
    console.log('🔧 HousekeepingService initialized');
    console.log('🌐 API URL:', this.apiUrl);
  }

  getAllTasks(): Observable<HousekeepingTask[]> {
    console.log('📡 GET all housekeeping tasks');
    return this.http.get<HousekeepingTask[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getTaskById(id: number): Observable<HousekeepingTask> {
    console.log('📡 GET task by ID:', id);
    return this.http.get<HousekeepingTask>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  getTasksByRoom(roomId: number): Observable<HousekeepingTask[]> {
    console.log('📡 GET tasks by room:', roomId);
    return this.http.get<HousekeepingTask[]>(`${this.apiUrl}/room/${roomId}`).pipe(
      catchError(this.handleError)
    );
  }

  getTasksByStaff(staffId: number): Observable<HousekeepingTask[]> {
    console.log('📡 GET tasks by staff:', staffId);
    return this.http.get<HousekeepingTask[]>(`${this.apiUrl}/staff/${staffId}`).pipe(
      catchError(this.handleError)
    );
  }

  getTasksByStatus(status: string): Observable<HousekeepingTask[]> {
    console.log('📡 GET tasks by status:', status);
    return this.http.get<HousekeepingTask[]>(`${this.apiUrl}/status/${status}`).pipe(
      catchError(this.handleError)
    );
  }

  getTasksByDate(date: string): Observable<HousekeepingTask[]> {
    console.log('📡 GET tasks by date:', date);
    return this.http.get<HousekeepingTask[]>(`${this.apiUrl}/date?date=${date}`).pipe(
      catchError(this.handleError)
    );
  }

  getTasksBetweenDates(startDate: string, endDate: string): Observable<HousekeepingTask[]> {
    console.log('📡 GET tasks between dates:', startDate, endDate);
    return this.http.get<HousekeepingTask[]>(
      `${this.apiUrl}/dates?startDate=${startDate}&endDate=${endDate}`
    ).pipe(
      catchError(this.handleError)
    );
  }

  createTask(task: any): Observable<HousekeepingTask> {
    console.log('📡 POST create task:', task);
    return this.http.post<HousekeepingTask>(this.apiUrl, task).pipe(
      catchError(this.handleError)
    );
  }

  updateTask(id: number, task: any): Observable<HousekeepingTask> {
    console.log('📡 PUT update task:', id, task);
    return this.http.put<HousekeepingTask>(`${this.apiUrl}/${id}`, task).pipe(
      catchError(this.handleError)
    );
  }

  updateTaskStatus(id: number, status: string): Observable<HousekeepingTask> {
    console.log('📡 PUT update task status:', id, status);
    return this.http.put<HousekeepingTask>(`${this.apiUrl}/${id}/status?status=${status}`, {}).pipe(
      catchError(this.handleError)
    );
  }

  deleteTask(id: number): Observable<any> {
    console.log('📡 DELETE task:', id);
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = 'An error occurred';
    console.error('❌ Housekeeping Service Error:', error);
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 404) {
        errorMessage = error.error?.message || 'Task not found';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Invalid task data';
      } else if (error.status === 401) {
        errorMessage = 'Unauthorized. Please login again.';
      } else if (error.status === 0) {
        errorMessage = 'Cannot connect to server.';
      } else if (error.error && typeof error.error === 'string') {
        errorMessage = error.error;
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Error: ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}