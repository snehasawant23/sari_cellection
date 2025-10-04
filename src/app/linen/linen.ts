import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-linen',
  imports: [CommonModule],
  templateUrl: './linen.html',
  styleUrl: './linen.css'
})
export class Linen {
  sarees = [
    {
      name: 'Pure Linen Saree',
      price: 2500,
      image: 'https://medias.utsavfashion.com/media/catalog/product/cache/1/image/1000x/040ec09b1e35df139433887a97daa66f/h/a/handloom-linen-saree-in-light-green-v1-sbea1295.jpg',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Linen Cotton Saree',
      price: 1200,
      image: 'https://i.pinimg.com/originals/8d/a6/84/8da6843e20f0dc9b5020e6d14b03e8d2.jpg',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Linen Silk Saree',
      price: 4500,
      image: 'https://www.loomfolks.com/wp-content/uploads/2022/02/Intense-Purple-Black-Check-Design-Handwoven-Linen-Saree-With-Thin-Zari-Border1.jpg',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Handloom Linen Saree',
      price: 5500,
      image: 'https://i.pinimg.com/736x/27/c6/ea/27c6eaa95243602e33f77d72e0a69063.jpg',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Printed Linen Saree',
      price: 2200,
      image:'https://www.loomfolks.com/wp-content/uploads/2023/10/Mesmerizing-Rust-Black-Handwoven-Linen-Saree-With-Lotus-Design-Pallu.jpg',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Embroidered Linen Saree',
      price: 1800,
      image: 'https://i.pinimg.com/originals/ea/eb/b8/eaebb8d7fbf91262ec27467ce96fed3f.jpg',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Digital Print Linen Saree',
      price: 7500,
      image: 'https://ik.imagekit.io/theloomdev/tr:c-at_max,w-1000,h-1333/catalog/product/i/m/img_6428_1.jpg',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Block Print Linen Saree',
      price: 2000,
      image: 'https://n3.sdlcdn.com/imgs/h/h/e/RED-SAREES-Pink-Linen-Saree-SDL041949892-1-aba07.jpg',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Zari Border Linen Saree',
      price: 9000,
      image: 'https://i.pinimg.com/originals/09/a1/d2/09a1d2f90c48f3d0715892c789e46f6a.jpg',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Linen Jamdani Saree',
      price: 3500,
      image: 'https://www.loomfolks.com/wp-content/uploads/2020/01/Mehendi-Green-Plain-Linen-Saree-with-Silver-Border.jpg',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}
