import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Multiplicacion } from './multiplicacion';

describe('Multiplicacion', () => {
  let component: Multiplicacion;
  let fixture: ComponentFixture<Multiplicacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Multiplicacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Multiplicacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
