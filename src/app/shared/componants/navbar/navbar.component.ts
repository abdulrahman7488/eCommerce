import { AuthService, userData } from './../../../core/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  localislogin = false;

  islogin = false;

  pages = [
    { title: 'Home', path: 'home' },
    { title: 'Products', path: 'products' },
    { title: 'Categories', path: 'catrgories' },
    { title: 'Brands', path: 'brands' },
    { title: 'Cart', path: 'cart' }
  ];

  authpages = [
    { title: 'Login', path: 'login' },
    { title: 'Register', path: 'register' }
  ];

  constructor(
    private flowbiteService: FlowbiteService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // تحميل Flowbite
    this.flowbiteService.loadFlowbite(() => {
      initFlowbite();
    });

    // متابعة حالة تسجيل الدخول
    this.authService.userData.subscribe( {
      next : (user) =>{
        console.log(user, "navbar1" ) ;
        if(user!= null){
          this.islogin = true;
        }else{ 
          this.islogin = false;
        }
      },
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
