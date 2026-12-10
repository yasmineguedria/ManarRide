import { TestBed } from '@angular/core/testing';

import { ManarserviceService } from './manarservice.service';

describe('ManarserviceService', () => {
  let service: ManarserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManarserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
