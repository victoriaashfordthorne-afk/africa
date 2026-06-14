import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Min } from './min';

describe('Min', () => {
  let component: Min;
  let fixture: ComponentFixture<Min>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Min],
    }).compileComponents();

    fixture = TestBed.createComponent(Min);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
