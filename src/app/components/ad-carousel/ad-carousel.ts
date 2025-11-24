// src/app/components/ad-carousel/ad-carousel.ts
import { Component, signal, effect } from '@angular/core';

interface Ad {
  id: number;
  imageUrl: string;
  altText: string;
}

@Component({
  selector: 'app-ad-carousel',
  templateUrl: './ad-carousel.html',
  styleUrls: ['./ad-carousel.css']
})
export class AdCarousel {
  ads = signal<Ad[]>([
    {
      id: 1,
      imageUrl: 'https://via.placeholder.com/1000x250?text=Oferta+1:+20%25+en+Verduras',
      altText: 'Oferta del 20% en todas las verduras esta semana'
    },
    {
      id: 2,
      imageUrl: 'https://via.placeholder.com/1000x250?text=Envío+Gratis+Hoy',
      altText: 'Envío gratis en pedidos superiores a $20'
    },
    {
      id: 3,
      imageUrl: 'https://via.placeholder.com/1000x250?text=Nuevas+Variedades+Orgánicas',
      altText: 'Nuevas variedades de verduras orgánicas disponibles'
    }
  ]);

  currentIndex = signal(0);

  constructor() {
    effect(() => {
      const interval = setInterval(() => {
        this.nextSlide();
      }, 5000);
      return () => clearInterval(interval);
    });
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }

  nextSlide() {
    this.currentIndex.update(i => (i + 1) % this.ads().length);
  }

  prevSlide() {
    this.currentIndex.update(i => (i - 1 + this.ads().length) % this.ads().length);
  }
}