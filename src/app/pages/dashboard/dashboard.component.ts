import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutService } from '../../services/about.service';
import { ProductService } from '../../services/product.service';
import { RouterLink } from '@angular/router';
import { WhyChooseUsService } from '../../services/why-choose-us.service';
import { AmcService } from '../../services/amc.service';
import { FormsModule } from '@angular/forms';
import { TestimonialService } from '../../services/testimonial.service';
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {

  slides = [
    { subtitle: 'Reliable, Automated & Space Efficient Parking Solutions', color: '#FFD700' },
    { subtitle: 'Smart Mechanical & Automated Parking Systems', color: '#00FFCC' },
    { subtitle: 'Innovative Vertical & Puzzle Parking Technology', color: '#FF6B9D' },
    { subtitle: 'Maximize Space with Intelligent Parking Design', color: '#7B68EE' },
    { subtitle: 'Advanced Parking Solutions for Modern Infrastructure', color: '#00BFFF' },
    { subtitle: 'Engineering Smarter Parking for Urban Environments', color: '#FF6B9D' },
    { subtitle: 'Efficient, Safe & Scalable Car Parking Systems', color: '#7B68EE' }
  ];

  currentIndex = 0;
  currentSubtitle = this.slides[0].subtitle;
  currentColor = this.slides[0].color;
  opacity = 1;

  private intervalId!: number;

  constructor(private aboutService: AboutService,private productService: ProductService,
     private whyChooseUsService: WhyChooseUsService, private amcService: AmcService,
     private testimonialService: TestimonialService) {}
  aboutData: any;
  products: any[] = [];
  whyChooseUs: any[] = [];
  amcData: any;
  enquiry: any;
  enquiryForm = {
    name: '',
    phone: '',
    message: ''
  };
  testimonials: any[] = [];
  visibleTestimonials: any[] = [];
  // business contact details
  enquiryDetails = {
    whatsappNumber: '9145544404', // change to your number
    email: 'shreeganesh.pvt@gmail.com',
    phone: '+91 9145544404'
  };
  ngOnInit() {
    //#region Carousel
    this.intervalId = window.setInterval(() => {
      this.opacity = 0;

      setTimeout(() => {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.currentSubtitle = this.slides[this.currentIndex].subtitle;
        this.currentColor = this.slides[this.currentIndex].color;
        this.opacity = 1;
      }, 400);

    }, 4000);
    //#endregion
    //#region About Us
     // About Us
  this.aboutService.getAboutUs().subscribe((data: any) => {
    console.log('About Data:', data);   // 👈 DEBUG
    this.aboutData = data;
  });

  // Products
  this.productService.getProducts().subscribe((data: any[]) => {
    console.log('Product Data:', data); // 👈 DEBUG
    this.products = data;
  });

  // Why Choose Us
  this.whyChooseUsService.getWhyChooseUs().subscribe((data: any[]) => {
    this.whyChooseUs = data;
  });

  // AMC
  this.amcService.getAmcDetails().subscribe((data: any) => {
    this.amcData = data;
  });

  // Testimonials
  this.testimonialService.getTestimonials().subscribe({
    next: (data: any[]) => {
      console.log('Testimonials:', data); // DEBUG LINE

      this.testimonials = data || [];
      this.visibleTestimonials = this.testimonials.slice(0, 3);
    },
    error: (err) => {
      console.error('Testimonial error', err);
    }
  });
    //#endregion
  }

 
   // Main form submit → WhatsApp
   sendEnquiry() {
    this.sendWhatsApp();
  }

  // WhatsApp
  sendWhatsApp() {
    const text =
      `Name: ${this.enquiryForm.name}%0A` +
      `Phone: ${this.enquiryForm.phone}%0A` +
      `Message: ${this.enquiryForm.message}`;

    const url = `https://wa.me/${this.enquiryDetails.phone}?text=${text}`;
    window.open(url, '_blank');
  }

  // Email
  sendEmail() {
    const subject = encodeURIComponent('Parking System Enquiry');
    const body = encodeURIComponent(
      `Name: ${this.enquiryForm.name}\n` +
      `Phone: ${this.enquiryForm.phone}\n\n` +
      `${this.enquiryForm.message}`
    );

    window.location.href =
      `mailto:${this.enquiryDetails.email}?subject=${subject}&body=${body}`;
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);

  }
}
