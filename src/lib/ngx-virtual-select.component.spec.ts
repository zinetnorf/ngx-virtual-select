import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxVirtualSelectComponent } from './ngx-virtual-select.component';

describe('NgxVirtualSelectComponent', () => {
  let component: NgxVirtualSelectComponent;
  let fixture: ComponentFixture<NgxVirtualSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxVirtualSelectComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NgxVirtualSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
