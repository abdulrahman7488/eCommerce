import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AuthService, userData } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { get } from 'http';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  isLoading: boolean = false;
  registerForm: FormGroup;
  message: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router, private toastr: ToastrService) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rePassword: ['', [Validators.required]],
      phone: ['', [Validators.required]]
    }, { validators: confirmPasswordValidator('password', 'rePassword') });
  }

  handleSubmit(value : userData) {
    this.isLoading = true; 
    this.authService.register(value).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log('Registration success:', res);
        localStorage.setItem('Token', res.token);
        this.authService.decodeToken(res.token);
        this.toastr.success('Registration successful!', 'Success');
        this.registerForm.reset();
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.isLoading = false;
        console.log('Registration Error:', error);
        if (error.error.message) {
          this.toastr.error(error.error.message, 'Error');
        } 
       
  }})
    };
  

    get nameController() {
  return this.registerForm.get('name');
}

get emailControl() {
  return this.registerForm.get('email');
}

get passwordControl() {
  return this.registerForm.get('password');
}

get rePasswordControl() {
  return this.registerForm.get('rePassword');
}

get phoneControl() {
  return this.registerForm.get('phone');
}




    }
  





// ✅ Custom Validator
export function confirmPasswordValidator(passwordControlName: string, confirmPasswordControlName: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const password = formGroup.get(passwordControlName)?.value;
    const confirmPassword = formGroup.get(confirmPasswordControlName)?.value;

    if (password !== confirmPassword) {
      formGroup.get(confirmPasswordControlName)?.setErrors({ confirmPasswordMismatch: true });
      return { confirmPasswordMismatch: true };
    } else {
      return null;
    }
  };
}

