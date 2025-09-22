import { Router } from '@angular/router';
import { AuthService } from './../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {

  constructor(
    private authService: AuthService,
    private toaster: ToastrService,
    private router :Router
  ) {}

  step: number = 1;

  forgetPasswordGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  verifyCodeGroup = new FormGroup({
    resetCode: new FormBuilder().control('', [Validators.required, Validators.minLength(6), Validators.maxLength(6)])
  });

  resetPasswordGroup = new FormGroup({
    email: new FormBuilder().control('', [Validators.required, Validators.email]),
    newPassword: new FormBuilder().control('', [Validators.required, Validators.minLength(6)])
  });

  handleForgetPassword() {
    if (this.forgetPasswordGroup.invalid) {
      this.forgetPasswordGroup.markAllAsTouched();
      return;
    }

    this.resetPasswordGroup.get('email')?.patchValue(this.forgetPasswordGroup.value.email || "");

    this.authService.forgetPassword({ email: this.forgetPasswordGroup.value.email! }).subscribe({
      next: (res) => {
        this.step = 2;
      }, error: (err) => {
        this.toaster.error(err.message, ' ', { timeOut: 1500 });
      }
    });
  }

  handleVerifyCode() {
    if (this.verifyCodeGroup.invalid) {
      this.verifyCodeGroup.markAllAsTouched();
      return;
    }

    this.authService.verifycode({ resetCode: this.verifyCodeGroup.value.resetCode! }).subscribe({
      next: (res) => {
        this.step = 3;
      }, error: (err) => {
        this.toaster.error(err.message, ' ', { timeOut: 1500 });
      }
    });
  }

  handleResetPassword() {
    if (this.resetPasswordGroup.invalid) {
      this.resetPasswordGroup.markAllAsTouched();
      return;
    }

    this.authService.resetPassword({
      email: this.resetPasswordGroup.value.email!,
      newPassword: this.resetPasswordGroup.value.newPassword!
    }).subscribe({
      next: (res) => {
        this.toaster.success('Password Reset Successfully', '', { timeOut: 1500 });
        localStorage.setItem('token',res.token);
        this.authService.decodeToken(res.token);
        this.router.navigate(['/login'])
      }, error: (err) => {
        this.toaster.error(err.message, ' ', { timeOut: 1500 });
      }
    });
  }

}
