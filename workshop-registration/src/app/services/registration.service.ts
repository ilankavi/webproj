import { Injectable } from '@angular/core';

export interface Registration {
  name: string;
  department: string;
  year: number;
  email: string;
  contact: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private registrations: Registration[] = [];

  addRegistration(reg: Registration) {
    this.registrations.push(reg);
  }

  getRegistrations(): Registration[] {
    return this.registrations;
  }

  deleteRegistration(index: number) {
    this.registrations.splice(index, 1);
  }
}
