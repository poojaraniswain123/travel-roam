import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit {

  ngOnInit(): void {
    // Create a timeline for sequenced animations
    const tl = gsap.timeline();

    // Animate elements fading in and sliding up
    tl.to('.hero-title', { y: -20, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 })
      .to('.hero-subtitle', { y: -20, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.6')
      .to('.hero-search', { y: -20, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.6');
  }
}