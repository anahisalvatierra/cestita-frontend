import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VegetablesPage } from './vegetables';

describe('Vegetables', () => {
  let component: VegetablesPage;
  let fixture: ComponentFixture<VegetablesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VegetablesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VegetablesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
