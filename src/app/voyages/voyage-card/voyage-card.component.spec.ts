import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoyageCardComponent } from './voyage-card.component';

describe('VoyageCardComponent', () => {
  let component: VoyageCardComponent;
  let fixture: ComponentFixture<VoyageCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VoyageCardComponent]
    });
    fixture = TestBed.createComponent(VoyageCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
