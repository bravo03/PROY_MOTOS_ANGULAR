import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  rating: number; // estrellas de 1 a 5
}

@Injectable({
  providedIn: 'root'
})


export class Products {


/* la exportarcion del servicio */
private products: Product[] = [
    {
    id: 1,
    nombre: "Moto GPX",
    descripcion: "Moto de alta cilindrada con diseño deportivo.",
    precio: 125000,
    imagen: "/img/moto1.jpg",
    rating: 5
  },
  {
    id: 2,
    nombre: "Moto Kawasaki R15",
    descripcion: "Estilo agresivo y potencia garantizada.",
    precio: 34000,
    imagen: "/img/moto2.jpg",
    rating: 4
  },
  {
    id: 3,
    nombre: "Moto KTM 3000cc",
    descripcion: "Máxima velocidad y rendimiento.",
    precio: 343000,
    imagen: "/img/moto3.jpg",
    rating: 5
  },
  {
    id: 4,
    nombre: "Moto Honda CBR500R",
    descripcion: "Perfecta combinación de velocidad y comodidad.",
    precio: 48000,
    imagen: "/img/moto4.jpg",
    rating: 4
  },
  {
    id: 5,
    nombre: "Moto Yamaha MT-07",
    descripcion: "Ligera, versátil y lista para la ciudad.",
    precio: 39500,
    imagen: "/img/moto5.jpg",
    rating: 4
  },
  {
    id: 6,
    nombre: "Moto Suzuki GSX-R1000",
    descripcion: "Pura potencia para amantes de la velocidad.",
    precio: 78000,
    imagen: "/img/moto6.jpg",
    rating: 5
  },
  {
    id: 7,
    nombre: "Moto BMW S1000RR",
    descripcion: "Ingeniería alemana y alto rendimiento.",
    precio: 125000,
    imagen: "/img/moto1.jpg",
    rating: 5
  },
  {
    id: 8,
    nombre: "Moto Ducati Panigale V4",
    descripcion: "Diseño italiano con alma de competición.",
    precio: 150000,
    imagen: "/img/moto3.jpg",
    rating: 5
  },
  {
    id: 9,
    nombre: "Moto Bajaj Pulsar NS200",
    descripcion: "Excelente relación calidad-precio.",
    precio: 17500,
    imagen: "/img/moto4.jpg",
    rating: 3
  },
  {
    id: 10,
    nombre: "Moto Harley-Davidson Iron 883",
    descripcion: "Estilo clásico y sonido inconfundible.",
    precio: 98000,
    imagen: "/img/moto5.jpg",
    rating: 4
  }
  ];


/* CREAR UN motodo para obtener productos */
constructor() {
}

getProducts(): Product [] {
    return this.products; 
}
}
