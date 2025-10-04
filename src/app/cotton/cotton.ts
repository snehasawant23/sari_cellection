import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cotton',
  imports: [CommonModule],
  templateUrl: './cotton.html',
  styleUrl: './cotton.css'
})
export class Cotton {
  sarees = [
    {
      name: 'Silk Saree',
      price: 2500,
      image: 'https://tse3.mm.bing.net/th/id/OIP.nrDk16MFWi-2tXEwKNVTmwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Cotton Saree',
      price: 1200,
      image: 'https://ivalinmabia.com/cdn/shop/files/nalinam-dark-purple-cotton-saree-sarees-209.webp?v=1725367557&width=1100',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Designer Saree',
      price: 4500,
      image: 'https://cdn.sareeka.com/image/data2020/cotton-traditional-saree-162067.jpg',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Banarasi Saree',
      price: 5500,
      image: 'https://th.bing.com/th/id/R.660bf19faa0c1f5dedbef8b5d120f90a?rik=rn%2f7B5QHK3cG%2bQ&riu=http%3a%2f%2fmonamaar.com%2fcdn%2fshop%2fproducts%2f0M1A2752.jpg%3fv%3d1679309108&ehk=meHldsjoeFZAX76nS7LfL7ha3lmnACx9FmSOG1Xosxo%3d&risl=&pid=ImgRaw&r=0',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Georgette Saree',
      price: 2200,
      image: 'https://cdn.sareeka.com/image/data2020/cotton-silk-peach-weaving-traditional-saree-157451.jpg',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Chiffon Saree',
      price: 1800,
      image: 'https://medias.utsavfashion.com/media/catalog/product/cache/1/image/1000x/040ec09b1e35df139433887a97daa66f/h/a/handloom-cotton-tant-saree-in-grey-v1-suua50_2.jpg',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Kanjivaram Saree',
      price: 7500,
      image: 'https://www.monastoor.com/wp-content/uploads/2022/11/White-Mul-Mul-Soft-Cotton-Saree-with-Ikkat-Print-2.jpeg',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Linen Saree',
      price: 2000,
      image: 'https://tse3.mm.bing.net/th/id/OIP.IU73-8HY-_OrLNgZXIQhGAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Paithani Saree',
      price: 9000,
      image: 'https://www.karagiri.com/cdn/shop/products/cotton-saree-white-red-cotton-saree-silk-saree-online-32014587134145.jpg?v=1651310775',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Net Saree',
      price: 3500,
      image: 'https://cpimg.tistatic.com/03352890/b/4/extra-03352890.jpg',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}
