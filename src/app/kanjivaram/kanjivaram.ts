import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-kanjivaram',
  imports: [CommonModule],
  templateUrl: './kanjivaram.html',
  styleUrl: './kanjivaram.css'
})
export class Kanjivaram {
 sarees = [
    {
      name: 'Traditional Kanjivaram Saree',
      price: 2500,
      image: 'https://i.etsystatic.com/26424823/r/il/a14395/3135724497/il_1588xN.3135724497_ckhx.jpg',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Modern / Designer Kanjivaram Saree',
      price: 1200,
      image: 'https://i.pinimg.com/originals/54/22/59/54225961cbd8721a65b7da32e8ba72cb.jpg',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Plain Body with Heavy Border kanjivaram',
      price: 4500,
      image: 'https://sareesbymuhurat.com/wp-content/uploads/2024/07/1171-Purple1.jpg',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Checks (Kottadi) Kanjivaram',
      price: 5500,
      image: 'https://i.pinimg.com/originals/09/e0/ea/09e0ea69db405e054c82c56ebdf81a75.jpg',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Temple Border Kanjivaram',
      price: 2200,
      image: 'https://cdn.shopify.com/s/files/1/1760/4649/products/kanjivaram-saree-flashy-green-handcrafted-kanjivaram-saree-silk-saree-online-24543272763585_450x@3x.jpg?v=1648521657',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Zari Brocade Kanjivaram',
      price: 1800,
      image: 'https://i.pinimg.com/736x/55/f7/4f/55f74f1aa079f5f22efafa8ad14b5347.jpg',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Butta (Motif) Kanjivaram',
      price: 7500,
      image: 'https://www.karagiri.com/cdn/shop/products/kanjivaram-saree-magenta-pink-kanjivaram-saree-silk-saree-online-24457544106177_450x.jpg?v=1648551433',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Korvai Kanjivaram',
      price: 2000,
      image: 'https://cdn.sareeka.com/image/cache/data2023/kanjivaram-silk-off-white-embroidered-contemporary-saree-263918-1000x1375.jpg',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Half and Half (Half Saree Style) Kanjivaram',
      price: 9000,
      image: 'https://tse1.mm.bing.net/th/id/OIP.3uJ1tap4iyTx_iUSQoclMgHaLH?w=1333&h=2000&rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Wedding / Bridal Kanjivaram',
      price: 3500,
      image: 'https://tse1.mm.bing.net/th/id/OIP.nwuzap0xw1hiZ6I7wI90ngHaKL?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}
