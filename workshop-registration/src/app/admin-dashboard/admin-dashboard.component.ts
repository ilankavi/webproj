import { Component } from '@angular/core';
import { RegistrationService, Registration } from '../services/registration.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
  registrations: Registration[] = [];

  constructor(private regService: RegistrationService) {}

  ngOnInit() {
    this.registrations = this.regService.getRegistrations();
  }

  delete(index: number) {
    this.regService.deleteRegistration(index);
    this.registrations = this.regService.getRegistrations();
  }
}
