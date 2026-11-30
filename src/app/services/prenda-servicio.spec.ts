import { TestBed } from '@angular/core/testing';
import { PrendaServicio } from './prenda-servicio';

describe('PrendaServicio', () => {
  let service: PrendaServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrendaServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
