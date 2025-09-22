import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, userData, userDatalogin } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
    imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  [x: string]: any;
  loginForm: FormGroup;
  message: string = '';
  isLoading: boolean = false;

  constructor(
    private Form: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.loginForm = new FormGroup({
      email: this.Form.control('', [Validators.required, Validators.email]),
      password: this.Form.control('', [Validators.required, Validators.minLength(6), Validators.pattern(/^[A-Z][a-z@#!$%^&*0-9]{5,}$/)])
    });
  }

  login(value : userDatalogin)  {
      this.isLoading = true;
      this.authService.login(value).subscribe({
        next: (res) => {
          this.isLoading = false;
          console.log('Login success:', res);
          this.toastr.success('Login successful!', 'Success');
          

          // حفظ التوكن
          localStorage.setItem('userToken', res.token);

          this.authService.decodeToken(res.token);
          this.loginForm.reset();
          console.log(localStorage.getItem('userToken'));


          // التوجيه للـ Home
          this.router.navigate(['/home']);
        },error:(error) => {
          this.isLoading = false;
          console.log('Login Error:', error);
          if (error.error.message) {
            this.toastr.error(error.error.message, 'Error');
          }

      }});
    }

   get emailcontrol() {
    return this.loginForm.get('email');
  }
  get passwordcontrol() {
    return this.loginForm.get('password');
  }  
  }

 