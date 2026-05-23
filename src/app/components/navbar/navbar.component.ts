import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {

  ngOnInit(): void {
    // Animate the navbar dropping down smoothly on load
    gsap.from('.navbar-container', {
      y: -100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out'
    });
  }
}