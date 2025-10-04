import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-silk',
  imports: [CommonModule],
  templateUrl: './silk.html',
  styleUrl: './silk.css'
})
export class Silk {
  sarees = [
    {
      name: 'Mysore Silk Saree Karnataka',
      price: 2500,
      image: 'https://ik.imagekit.io/ldqsn9vvwgg/images/1561927.jpg',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Patola Silk Saree Gujarat',
      price: 1200,
      image: 'https://cdn.sareeka.com/image/data2020/embroidered-silk-saree-141027.jpg',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Paithani Silk Saree Maharashtra',
      price: 4500,
      image: 'https://www.kollybollyethnics.com/image/catalog/data/07Oct2022/Silk-Saree-with-blouse-in-Yellow-colour-1453.jpg',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Baluchari Silk Saree West Bengal',
      price: 5500,
      image: 'https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/h/a/handloom-pure-silk-gadwal-saree-in-red-v1-stga444.jpg',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Tussar (Kosa) Silk Saree Bihar / Jharkhand',
      price: 2200,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ytN0kPhEyrGdRrdVmQTtGAHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Assam Silk (Muga & Eri) Saree Assam',
      price: 1800,
      image: 'https://www.likeadiva.com/media/pimages/16139841979083F.jpg',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Dharmavaram Silk Saree Andhra Pradesh',
      price: 7500,
      image: 'https://tse3.mm.bing.net/th/id/OIP.QB1mGHJAGWY0-eOcSuMFWgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Konrad (Temple) Silk Saree Tamil Nadu',
      price: 2000,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ZI5K8MDz7J_6JnBUi2yG5QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Gadwal Silk Saree Telangana',
      price: 9000,
      image: 'https://i.pinimg.com/originals/b9/01/77/b90177c8e2bbdf05785bd494d3f5f12f.jpg',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Uppada Silk Saree Andhra Pradesh',
      price: 3500,
      image: 'https://tse1.explicit.bing.net/th/id/OIP.RcyaiX3Dcbx6nMx55wtseAHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}

