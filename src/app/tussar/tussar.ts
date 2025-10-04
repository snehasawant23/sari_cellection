import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tussar',
  imports: [CommonModule],
  templateUrl: './tussar.html',
  styleUrl: './tussar.css'
})
export class Tussar {
  sarees = [
    {
      name: 'Pure Tussar Silk Saree',
      price: 2500,
      image: 'https://cdn.shopify.com/s/files/1/1760/4649/products/tussar-silk-rust-orange-tussar-saree-silk-saree-online-30834621874369_450x@3x.jpg?v=1648605761',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Ghicha Tussar Saree',
      price: 1200,
      image: 'https://cdn.shopify.com/s/files/1/1760/4649/products/tussar-silk-fucsia-pink-tussar-saree-silk-saree-online-30834617909441_450x@2x.jpg?v=1648525203',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Kosa Tussar Saree (Chhattisgarh)',
      price: 4500,
      image: 'https://cdn.shopify.com/s/files/1/1760/4649/products/tussar-silk-firozi-blue-tussar-saree-silk-saree-online-30834600411329_450x@2x.jpg?v=1648520801',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Bhagalpuri Tussar Saree (Bihar)',
      price: 5500,
      image: 'https://www.parinita.co.in/cdn/shop/files/Red-Gopalpur-Tussar-Silk-Saree-with-Ikat-Pattern-Tussar-Saree.jpg?v=1704036539',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Kantha Stitch Tussar Saree (West Bengal)',
      price: 2200,
      image: 'https://tse3.mm.bing.net/th/id/OIP._u4h9ljbYv3yIZf-bsDmJAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Block Print Tussar Saree',
      price: 1800,
      image: 'https://tse3.mm.bing.net/th/id/OIP.mQ0I_kAqVQ2vR1eNcf9esQHaLH?w=900&h=1350&rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Hand-Painted / Madhubani Tussar Saree',
      price: 7500,
      image: 'https://tse1.explicit.bing.net/th/id/OIP.LHMWhaAADVUO6p7uxs_JQAHaLH?w=800&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Tribal / Dokra Motif Tussar Saree',
      price: 2000,
      image: 'https://assets0.mirraw.com/images/8612768/image_zoom.jpeg?1609851578',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Zari Border Tussar Saree',
      price: 9000,
      image: 'https://th.bing.com/th/id/R.66ae13983a9577be1c107fe32cac6a2b?rik=4F4ysVyY%2fCVUUw&riu=http%3a%2f%2fsareewave.com%2fcdn%2fshop%2ffiles%2fWVHANDLOOMTUSSAR101LightPink_Beige.jpg%3fv%3d1722501894&ehk=pVBhQgnGuCjf%2fC4KkKKyd02cJFkGqDKjjEdnGTGyOSY%3d&risl=&pid=ImgRaw&r=0',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Tussar Cotton Blend Saree',
      price: 3500,
      image: 'https://i.pinimg.com/originals/c3/36/6c/c3366ca09554e10cfae2a5ffc6d73f5a.jpg',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}

