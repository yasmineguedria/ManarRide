import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RechercherTrajetComponent } from './rechercher-trajet.component';

describe('RechercherTrajetComponent', () => {
  let component: RechercherTrajetComponent;
  let fixture: ComponentFixture<RechercherTrajetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RechercherTrajetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RechercherTrajetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
