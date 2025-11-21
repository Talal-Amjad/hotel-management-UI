import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../../services/room.service';
import { RoomTypeService } from '../../../services/room-type.service';
import { AmenityService } from '../../../services/amenity.service';
import { Room } from '../../../models/room.model';
import { RoomType } from '../../../models/room-type.model';
import { Amenity } from '../../../models/amenity.model';

@Component({
  selector: 'app-room-form',
  templateUrl: './room-form.component.html',
  styleUrls: ['./room-form.component.css']
})
export class RoomFormComponent implements OnInit {
  room: any = {
    roomNumber: '',
    status: 'AVAILABLE',
    roomType: {
      id: 0
    }
  };

  roomTypes: RoomType[] = [];
  allAmenities: Amenity[] = [];
  selectedAmenityIds: number[] = [];
  // Keep a copy of the original amenities when loading a room (used to compute diffs)
  originalAmenityIds: number[] = [];
  
  isEditMode = false;
  roomId: number | null = null;
  loading = false;
  submitted = false;
  errorMessage = '';

  roomStatuses = ['AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'RESERVED'];

  constructor(
    private roomService: RoomService,
    private roomTypeService: RoomTypeService,
    private amenityService: AmenityService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadRoomTypes();
    this.loadAmenities();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.roomId = +params['id'];
        this.loadRoom(this.roomId);
      }
    });
  }

  loadRoomTypes(): void {
    this.roomTypeService.getAllRoomTypes().subscribe({
      next: (data) => {
        console.log('Room types loaded:', data);
        this.roomTypes = data;
      },
      error: (error) => {
        console.error('Error loading room types:', error);
      }
    });
  }

  loadAmenities(): void {
    this.amenityService.getAllAmenities().subscribe({
      next: (data) => {
        console.log('Amenities loaded:', data);
        this.allAmenities = data;
      },
      error: (error) => {
        console.error('Error loading amenities:', error);
      }
    });
  }

  loadRoom(id: number): void {
    this.loading = true;
    this.roomService.getRoomById(id).subscribe({
      next: (data) => {
        console.log('Room loaded:', data);
        
        // Map room data to form
        this.room = {
          roomNumber: data.roomNumber,
          status: data.status,
          roomType: {
            id: data.roomType?.id || 0
          }
        };

        if (data.amenities && data.amenities.length > 0) {
            this.selectedAmenityIds = data.amenities.map(a => a.id!);
            this.originalAmenityIds = [...this.selectedAmenityIds];
        }

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading room:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  toggleAmenity(amenityId: number): void {
    const index = this.selectedAmenityIds.indexOf(amenityId);
    
    if (index > -1) {
      this.selectedAmenityIds.splice(index, 1);
    } else {
      this.selectedAmenityIds.push(amenityId);
    }
    
    console.log('Selected amenities:', this.selectedAmenityIds);
  }

  isAmenitySelected(amenityId: number): boolean {
    return this.selectedAmenityIds.includes(amenityId);
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    if (this.isEditMode && this.roomId) {
      this.roomService.updateRoom(this.roomId, this.room).subscribe({
        next: (response) => {
         
          this.updateRoomAmenities(this.roomId!);
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    } else {
      this.roomService.createRoom(this.room).subscribe({
        next: (response) => {
          if (this.selectedAmenityIds.length > 0 && response.id) {
            this.addAmenitiesToRoom(response.id);
          } else {
            alert('Room created successfully!');
            this.router.navigate(['/rooms']);
          }
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    }
  }


  addAmenitiesToRoom(roomId: number): void {
    this.roomService.addAmenitiesToRoom(roomId, this.selectedAmenityIds).subscribe({
        next: (response) => {
        alert('Room created with amenities successfully!');
        this.router.navigate(['/rooms']);
      },
      error: (error) => {
        alert('Room created but failed to add amenities: ' + error.message);
        this.router.navigate(['/rooms']);
      }
    });
  }

  updateRoomAmenities(roomId: number): void {
    const toAdd = this.selectedAmenityIds.filter(id => !this.originalAmenityIds.includes(id));
    const toRemove = this.originalAmenityIds.filter(id => !this.selectedAmenityIds.includes(id));

    if (toAdd.length === 0 && toRemove.length === 0) {
      alert('Room updated successfully!');
      this.router.navigate(['/rooms']);
      return;
    }

    const finish = (msg: string) => {
      alert(msg);
      this.router.navigate(['/rooms']);
    };

    if (toRemove.length > 0) {
      this.roomService.removeAmenitiesFromRoom(roomId, toRemove).subscribe({
        next: () => {
          console.log('Removed amenities from room:', toRemove);
          if (toAdd.length > 0) {
            this.roomService.addAmenitiesToRoom(roomId, toAdd).subscribe({
              next: () => {
                console.log('Added amenities to room:', toAdd);
                finish('Room and amenities updated successfully!');
              },
              error: (error) => {
                console.error('Error adding amenities after removal:', error);
                finish('Room updated but failed to add some amenities: ' + error.message);
              }
            });
          } else {
            finish('Room and amenities updated successfully!');
          }
        },
        error: (error) => {
          console.error('Error removing amenities:', error);
          if (toAdd.length > 0) {
            this.roomService.addAmenitiesToRoom(roomId, toAdd).subscribe({
              next: () => finish('Room updated; some amenities added, removal failed.'),
              error: (err) => finish('Room updated but failed to update amenities: ' + err.message)
            });
          } else {
            finish('Room updated but failed to remove some amenities: ' + error.message);
          }
        }
      });
    } else if (toAdd.length > 0) {
      // Only additions
      this.roomService.addAmenitiesToRoom(roomId, toAdd).subscribe({
        next: () => {
          console.log('Added amenities to room:', toAdd);
          finish('Room and amenities updated successfully!');
        },
        error: (error) => {
          console.error('Error adding amenities:', error);
          finish('Room updated but failed to add some amenities: ' + error.message);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/rooms']);
  }
}