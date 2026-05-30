import { TestBed } from '@angular/core/testing';

import { UidsServiceService } from './uids-service.service';

describe('UidsServiceService', () => {
  let service: UidsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UidsServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
