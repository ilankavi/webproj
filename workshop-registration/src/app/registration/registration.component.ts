import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RegistrationService } from '../services/registration.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  constructor(private fb: FormBuilder, private regService: RegistrationService) {}

  registrationForm = this.fb.group({
    name: ['', Validators.required],
    department: ['', Validators.required],
    year: ['', [Validators.required, Validators.min(1), Validators.max(4)]],
    email: ['', [Validators.required, Validators.email]],
    contact: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
  });

  onSubmit() {
    if (this.registrationForm.valid) {
      this.regService.addRegistration(this.registrationForm.value);
      alert('Registration successful!');
      this.registrationForm.reset();
    }
  }
}
