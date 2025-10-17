import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaimentStatutsComponent } from './paiment-statuts.component';

describe('PaimentStatutsComponent', () => {
  let component: PaimentStatutsComponent;
  let fixture: ComponentFixture<PaimentStatutsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PaimentStatutsComponent]
    });
    fixture = TestBed.createComponent(PaimentStatutsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
