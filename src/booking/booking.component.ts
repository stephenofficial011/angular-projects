import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { BokkingService } from './booking.service';

@Component({
  selector: 'book-page',
  standalone: true,
  providers: [BokkingService],
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './booking.component.html',
})
export class BookingComponent implements OnInit {
  bookingForm!: FormGroup;

  constructor(
    private route: Router,
    private fb: FormBuilder,
    private service: BokkingService
  ) {}

  ngOnInit(): void {
    this.bookingForm = this.fb.nonNullable.group({
      passengerName: ['', Validators.required],
      traveldate: ['', Validators.required],
      foodType: ['', Validators.required],
      varities: ['', Validators.required],
    });
  }

  submitForm() {
    if (this.bookingForm.valid) {
      this.service.createDetails(this.bookingForm.getRawValue).subscribe({
        next: () => {
          console.log(this.bookingForm.getRawValue);
        },
        error: () => {
          this.route.navigateByUrl('error');
        },
      });
      this.route.navigateByUrl('welcome');
    } else {
      this.route.navigateByUrl('error');
    }
  }

  get f() {
    return this.bookingForm.controls;
  }
}
