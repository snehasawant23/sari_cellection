import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-banarasi',
  imports: [CommonModule],
  templateUrl: './banarasi.html',
  styleUrl: './banarasi.css'
})
export class Banarasi {
  sarees = [
    {
      name: 'Katan Banarasi Saree',
      price: 2500,
      image: 'https://tse4.mm.bing.net/th/id/OIP.mcLdzsWNwJ_xN3PvuhfnhAHaKL?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Organza (Kora) Banarasi Saree',
      price: 1200,
      image: 'https://cdn.sareeka.com/image/cache/data2020/banarasi-silk-weaving-traditional-saree-162420-1000x1375.jpg',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Georgette Banarasi Saree',
      price: 4500,
      image: 'https://tse2.mm.bing.net/th/id/OIP.6b8WZ68HN_6P3SO44fWOQAHaKL?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Shattir / Tissue Banarasi Saree',
      price: 5500,
      image: 'https://www.karagiri.com/cdn/shop/products/BANARASIVOL2-474C_3.jpg?v=1673249831',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Resham Banarasi Saree',
      price: 2200,
      image: 'https://tse1.mm.bing.net/th/id/OIP.GZm2n7FlMLVKb9eF7UnjpQHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Jangla Banarasi Saree',
      price: 1800,
      image: 'https://tse2.mm.bing.net/th/id/OIP.dtsGgFiS692k-Njvbfly3QHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Cutwork Banarasi Saree',
      price: 7500,
      image: 'https://tse2.mm.bing.net/th/id/OIP.jmF06hwWPHgsmbuAg9Gk5AHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Kadhua Banarasi Saree',
      price: 2000,
      image: 'https://i.pinimg.com/originals/2c/a9/0b/2ca90b9e72cbd6868f29e640c95f8bae.jpg',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Meenakari Banarasi Saree',
      price: 9000,
      image: 'https://i.pinimg.com/originals/2c/a9/0b/2ca90b9e72cbd6868f29e640c95f8bae.jpg',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Tanchoi Banarasi Saree',
      price: 3500,
      image: 'https://i.pinimg.com/originals/9f/86/a5/9f86a5ab3cd266a05c15305854412bc8.jpg',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}

