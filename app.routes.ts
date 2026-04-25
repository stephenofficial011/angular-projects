import { Routes } from '@angular/router';
import { welcomeComponent } from './src/welcome';
import { BookingComponent } from './src/booking/booking.component';

export const routes: Routes = [
  { path: 'welcome', component: welcomeComponent },
  { path: 'booking', component: BookingComponent },
  { path: '', redirectTo: 'booking', pathMatch: 'full' },
];
