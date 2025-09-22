import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { HomeComponent } from './features/home/home.component';
import { CartComponent } from './features/cart/cart.component';
import { RegisterComponent } from './features/register/register.component';
import { LoginComponent } from './features/login/login.component';
import { ResetPasswordComponent } from './features/reset-password/reset-password.component';


export const routes: Routes = [
  { path: 'reset-password', loadComponent: () => import('./features/reset-password/reset-password.component').then(m => m.ResetPasswordComponent) },
  { path: 'login', loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/register/register.component').then(m => m.RegisterComponent) },
  
  


    {
        path: '', redirectTo: 'home', pathMatch: 'full'
    },

    {        path: 'home',  loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)},
     {
        path: 'products',
        loadComponent: () => import('./features/products/products.component').then(m => m.ProductsComponent)
    },{

        path:'product-details/:id/:title',
        loadComponent: () => import('./features/product-details/product-details.component').then(m => m.ProductDetailsComponent)

    },
    {
        path: 'cart',
        loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent)
    },
    {
        path: 'catrgories',
        loadComponent: () => import('./features/catrgories/catrgories.component').then(m => m.CatrgoriesComponent)
    },
    {
        path: 'brands',
        loadComponent: () => import('./features/brands/brands.component').then(m => m.BrandsComponent)
    },
    {
        path: 'login',
        loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./features/register/register.component').then(m => m.RegisterComponent)
    },
    {
        path:'**', loadComponent: () => import('./features/notfound/notfound.component').then(m => m.NotfoundComponent)   
    }

];
