import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.scss'
})
export class PackagesComponent implements OnInit {

  ngOnInit(): void {
    // Animate the header
    gsap.from('.packages-header', {
      scrollTrigger: {
        trigger: '.packages-header',
        start: 'top 80%',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Slide first card in from the left
    gsap.from('.package-card-left', {
      scrollTrigger: {
        trigger: '.package-card-left',
        start: 'top 85%',
      },
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // Slide second card in from the right
    gsap.from('.package-card-right', {
      scrollTrigger: {
        trigger: '.package-card-right',
        start: 'top 85%',
      },
      x: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }
}