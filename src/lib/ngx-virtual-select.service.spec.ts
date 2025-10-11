import { TestBed } from '@angular/core/testing';

import { NgxVirtualSelectService } from './ngx-virtual-select.service';

describe('NgxVirtualSelectService', () => {
  let service: NgxVirtualSelectService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxVirtualSelectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
