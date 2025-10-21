import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegimesTributarios } from './regimes-tributarios';

describe('RegimesTributarios', () => {
  let component: RegimesTributarios;
  let fixture: ComponentFixture<RegimesTributarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegimesTributarios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegimesTributarios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
