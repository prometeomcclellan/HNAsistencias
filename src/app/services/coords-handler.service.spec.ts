import { TestBed } from '@angular/core/testing';

import { CoordsHandlerService } from './coords-handler.service';

describe('CoordsHandlerService', () => {
  let service: CoordsHandlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoordsHandlerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
