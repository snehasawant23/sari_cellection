import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Georgette } from './georgette';

describe('Georgette', () => {
  let component: Georgette;
  let fixture: ComponentFixture<Georgette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Georgette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Georgette);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
