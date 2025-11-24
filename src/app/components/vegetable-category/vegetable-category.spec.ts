import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VegetableCategoryComponent } from './vegetable-category';

describe('VegetableCategory', () => {
  let component: VegetableCategoryComponent;
  let fixture: ComponentFixture<VegetableCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VegetableCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VegetableCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
