import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationTrajetComponent } from './reservation-trajet.component';

describe('ReservationTrajetComponent', () => {
  let component: ReservationTrajetComponent;
  let fixture: ComponentFixture<ReservationTrajetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationTrajetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationTrajetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
