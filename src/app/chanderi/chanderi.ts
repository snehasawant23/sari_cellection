import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-chanderi',
  imports: [CommonModule],
  templateUrl: './chanderi.html',
  styleUrl: './chanderi.css'
})
export class Chanderi {
  sarees = [
    {
      name: 'Chanderi Silk Saree',
      price: 2500,
      image: 'https://tse1.mm.bing.net/th/id/OIP.siiOKfc4aHLJTCMQnGNAwQHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Chanderi Cotton Saree',
      price: 1200,
      image: 'https://tse1.mm.bing.net/th/id/OIP.Szbuoj35o1CK6YZibalaBQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Chanderi Silk-Cotton Saree',
      price: 4500,
      image: 'https://5.imimg.com/data5/SELLER/Default/2022/1/UF/SA/OL/36869744/whatsapp-image-2022-01-08-at-12-48-16-pm-6--1000x1000.jpeg',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Zari Border Chanderi Saree',
      price: 5500,
      image: 'https://images.herzindagi.info/her-zindagi-english/images/2024/10/15/template/image/Multicoloured-Chanderi-Saree-Design-1729010253569.jpg',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Butti / Motif Chanderi Saree',
      price: 2200,
      image: 'https://assets0.mirraw.com/images/7584475/image_zoom.jpeg?1574853232',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Printed Chanderi Saree',
      price: 1800,
      image: 'https://assets0.mirraw.com/images/7120063/IMG_6543_2048x_zoom.jpg?1560520456',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Embroidered Chanderi Saree',
      price: 7500,
      image: 'https://ik.imagekit.io/ldqsn9vvwgg/images/1639068.jpg',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Banarasi Chanderi Saree',
      price: 2000,
      image: 'https://www.trendbux.com/wp-content/uploads/2019/06/Chanderi-Silk-Saree.jpg',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Pastel Shade Chanderi Saree',
      price: 9000,
      image: 'https://i.pinimg.com/originals/f4/14/87/f4148764f3dff4205f980d92a7e0b042.jpg',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Pure Handloom Chanderi Saree',
      price: 3500,
      image: 'https://static3.azafashions.com/uploads/product/1664964-0965399001662212285.jpg',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}

