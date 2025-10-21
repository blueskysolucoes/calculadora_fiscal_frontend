import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aliquotas } from './aliquotas';

describe('Aliquotas', () => {
  let component: Aliquotas;
  let fixture: ComponentFixture<Aliquotas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aliquotas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aliquotas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
