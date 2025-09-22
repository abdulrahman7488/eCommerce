import { Router } from '@angular/router';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import {jwtDecode} from 'jwt-decode';
import { isPlatformBrowser } from '@angular/common';


export interface userData {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface userDatalogin {
  email: string;
  password: string;

}




@Injectable({
  providedIn: 'root'
})
export class AuthService {
  islogin = new BehaviorSubject<boolean>(false);
  // Observable لمتابعة المستخدم
  userData :BehaviorSubject<any> = new BehaviorSubject(null);

  private baseUrl = 'https://ecommerce.routemisr.com/api/v1/auth';

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object ,private Router: Router) {
    if (isPlatformBrowser(this.platformId)) {
    
      const token = localStorage.getItem('Token');
      if (token) {
        this.decodeToken(token);
      }
    }
  }

  // فك التوكن وتحديث userData
 decodeToken(token: string) {
    const decoded = jwtDecode(token);
    console.log(decoded);
    this.userData.next(decoded);
    return decoded;
  
  }

  // حفظ التوكن


  // تسجيل الدخول تلقائي بعد إعادة تحميل الصفحة
 

  // تسجيل الخروج
  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('Token');
      this.userData.next(null);
      this.Router.navigate(['/login']);
    }
    
  }

  // ✅ تسجيل مستخدم جديد
  register(data : userData): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, data);
  }

  // ✅ تسجيل دخول
  login(data : userDatalogin): Observable<any> {
    return this.http.post(`${this.baseUrl}/signin`, data);
  }

  // ✅ نسيت كلمة المرور
  forgetPassword(data : { email: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgotPasswords`, data);
  }

  verifycode(data : { resetCode: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/verifyResetCode`, data);
  }

 // ✅ إعادة تعيين كلمة المرور
resetPassword(data: { email: string, newPassword: string }): Observable<any> {
  return this.http.put(`${this.baseUrl}/resetPassword`, data);
}


  // الحصول على التوكن
  getUserToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('Token') : null;
  }
}
