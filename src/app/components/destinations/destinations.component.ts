import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.scss'
})
export class DestinationsComponent implements OnInit {

  ngOnInit(): void {
    // Animate the header
    gsap.from('.destination-header', {
      scrollTrigger: {
        trigger: '.destination-header',
        start: 'top 80%', // Triggers when the top of the header hits 80% down the viewport
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Stagger animate the cards
    gsap.from('.destination-card', {
      scrollTrigger: {
        trigger: '.destination-header', // Use header as trigger so they animate together
        start: 'top 70%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2, // This makes them pop up one after the other!
      ease: 'power3.out'
    });
  }
}