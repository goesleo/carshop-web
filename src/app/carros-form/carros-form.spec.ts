import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrosForm } from './carros-form';

describe('CarrosForm', () => {
  let component: CarrosForm;
  let fixture: ComponentFixture<CarrosForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrosForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrosForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
