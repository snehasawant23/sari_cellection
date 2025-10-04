import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tussar } from './tussar';

describe('Tussar', () => {
  let component: Tussar;
  let fixture: ComponentFixture<Tussar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tussar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tussar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
