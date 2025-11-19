import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HousekeepingListComponent } from './housekeeping-list.component';

describe('HousekeepingListComponent', () => {
  let component: HousekeepingListComponent;
  let fixture: ComponentFixture<HousekeepingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HousekeepingListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HousekeepingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
