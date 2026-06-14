import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fade } from './fade';

describe('Fade', () => {
  let component: Fade;
  let fixture: ComponentFixture<Fade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fade],
    }).compileComponents();

    fixture = TestBed.createComponent(Fade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
