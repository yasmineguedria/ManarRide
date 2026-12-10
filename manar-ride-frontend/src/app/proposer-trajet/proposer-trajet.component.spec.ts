import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProposerTrajetComponent } from './proposer-trajet.component';

describe('ProposerTrajetComponent', () => {
  let component: ProposerTrajetComponent;
  let fixture: ComponentFixture<ProposerTrajetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProposerTrajetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProposerTrajetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
