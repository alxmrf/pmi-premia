import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-bar.html',
  styleUrls: ['./nav-bar.scss'],
})
export class NavBar {
  isScrolled = false;

  navItems = [
    { label: 'SOBRE', route: '/sobre' },
    { label: 'TRILHAS', route: '/trilhas' },
    { label: 'PALESTRANTES', route: '/palestrantes' },
    { label: 'INGRESSO', route: '/ingresso' },
    { label: 'PATROCINADORES', route: '/patrocinadores' },
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollOffset =
      window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    this.isScrolled = scrollOffset > 50;
  }
}
