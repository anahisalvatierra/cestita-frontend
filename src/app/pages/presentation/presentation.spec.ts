import { ComponentFixture, TestBed } from '@angular/core/testing';

import {  PresentationPage } from './presentation';

describe('Presentation', () => {
  let component:  PresentationPage;
  let fixture: ComponentFixture<PresentationPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ PresentationPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent( PresentationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
