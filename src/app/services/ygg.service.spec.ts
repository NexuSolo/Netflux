import { TestBed } from '@angular/core/testing';

import { YggService } from './ygg.service';

describe('YggService', () => {
  let service: YggService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(YggService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
