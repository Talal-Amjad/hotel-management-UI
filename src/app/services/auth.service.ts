import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;
  private users: User[] = [
    {
      id: 1,
      username: 'admin',
      email: 'admin@hotel.com',
      password: 'admin123',
      role: 'ADMIN'
    },
    {
      id: 2,
      username: 'staff',
      email: 'staff@hotel.com',
      password: 'staff123',
      role: 'STAFF'
    }
  ];

  constructor() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }

  login(email: string, password: string): Observable<User> {
    const user = this.users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const loggedInUser = { ...user, token: 'dummy-token-' + Date.now() };
      delete loggedInUser.password;
      this.currentUser = loggedInUser;
      localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
      return of(loggedInUser).pipe(delay(500));
    }
    
    return throwError(() => new Error('Invalid credentials')).pipe(delay(500));
  }

  register(user: User): Observable<User> {
    const existingUser = this.users.find(u => u.email === user.email);
    
    if (existingUser) {
      return throwError(() => new Error('User already exists')).pipe(delay(500));
    }
    
    const newUser = { 
      ...user, 
      id: this.users.length + 1,
      role: 'USER'
    };
    this.users.push(newUser);
    
    const registeredUser = { ...newUser };
    delete registeredUser.password;
    return of(registeredUser).pipe(delay(500));
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}