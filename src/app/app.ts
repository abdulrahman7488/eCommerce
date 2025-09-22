import { AuthService } from './core/services/auth.service';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./shared/componants/navbar/navbar.component";
import { FooterComponent } from "./shared/componants/footer/footer.component";
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ مهم عشان component standalone
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ✅ صححتها
})
export class AppComponent {
  protected title = 'eCommerce';
  private authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      console.log("hiiii");
      const token = localStorage.getItem('Token');
      if (token) {
        this.authService.decodeToken(token);
      }
    }
  }
}
