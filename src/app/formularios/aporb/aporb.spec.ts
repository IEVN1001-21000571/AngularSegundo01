import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aporb } from './aporb';

describe('Aporb', () => {
  let component: Aporb;
  let fixture: ComponentFixture<Aporb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aporb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aporb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
