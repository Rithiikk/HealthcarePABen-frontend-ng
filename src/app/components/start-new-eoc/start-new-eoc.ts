import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-new-eoc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './start-new-eoc.html',
  styleUrl: './start-new-eoc.css'
})
export class StartNewEoc {

  selectedService = '';

  healthcareServices = [
    'Prescription Drugs',
    'Radiology',
    'Medical Procedures',
    'Durable Medical Equipment',
    'Admissions & Others',
    'Medical Services'
  ];

  constructor(private router: Router) {}

  onServiceSelect(service: string): void {
    this.selectedService = service;

    this.router.navigate(['/eoc/create'], {
      queryParams: { service }
    });
  }
}