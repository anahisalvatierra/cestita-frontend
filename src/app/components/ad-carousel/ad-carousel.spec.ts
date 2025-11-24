import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdCarousel } from './ad-carousel';

describe('AdCarousel', () => {
  let component: AdCarousel;
  let fixture: ComponentFixture<AdCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdCarousel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
