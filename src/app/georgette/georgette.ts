import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-georgette',
  imports: [CommonModule],
  templateUrl: './georgette.html',
  styleUrl: './georgette.css'
})
export class Georgette {
  sarees = [
    {
      name: 'Pure Georgette Saree',
      price: 2500,
      image: 'https://cdn.sareeka.com/image/data2022/georgette-classic-saree-in-mustard-238989.jpg',
      description: 'Elegant silk saree perfect for weddings.'
    },
    {
      name: 'Crepe Georgette Saree',
      price: 1200,
      image: 'https://medias.utsavfashion.com/media/catalog/product/cache/1/image/1000x/040ec09b1e35df139433887a97daa66f/s/e/sequinned-georgette-saree-in-pink-v1-spf1448.jpg',
      description: 'Lightweight cotton saree for daily wear.'
    },
    {
      name: 'Printed Georgette Saree',
      price: 4500,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Am5JI7uPxz22i5HACwsxhQHaKf?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Trendy designer saree for parties.'
    },
    {
      name: 'Embroidered Georgette Saree',
      price: 5500,
      image: 'https://i.etsystatic.com/40158669/r/il/4bf68f/5483270213/il_1588xN.5483270213_qoml.jpg',
      description: 'Luxurious Banarasi saree with golden work.'
    },
    {
      name: 'Designer / Party Wear Georgette Saree',
      price: 2200,
      image: 'https://tse3.mm.bing.net/th/id/OIP.qX9wi8Iu0m5BFHDER6ln2AHaJE?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Flowy georgette saree, light and stylish.'
    },
    {
      name: 'Half-and-Half Georgette Saree',
      price: 1800,
      image: 'https://tse3.mm.bing.net/th/id/OIP.GXIU_G2gH_5823gJEquqEwHaKt?rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Soft chiffon saree with elegant drape.'
    },
    {
      name: 'Zari & Zardozi Georgette Saree',
      price: 7500,
      image: 'https://i.etsystatic.com/24622444/r/il/5a84a5/3659605513/il_570xN.3659605513_7a68.jpg',
      description: 'Traditional Kanjivaram saree with rich zari work.'
    },
    {
      name: 'Chikankari Georgette Saree',
      price: 2000,
      image: 'https://th.bing.com/th/id/R.b28ca4dc4d3d96de72826dd5de5a6cb0?rik=TheLJLP56acK5w&riu=http%3a%2f%2fpeachmode.com%2fcdn%2fshop%2ffiles%2f1_PRNK-29311-OLIVEGREEN-PEACHMODE.jpg%3fv%3d1693993080&ehk=ylwICzUIFyj5tU8Bi63Y9dwf8bXiPWP86%2bpDYNLwdrU%3d&risl=&pid=ImgRaw&r=0',
      description: 'Breathable linen saree, perfect for summer.'
    },
    {
      name: 'Bandhani / Tie & Dye Georgette Saree',
      price: 9000,
      image: 'https://ik.imagekit.io/ldqsn9vvwgg/images/1589431.jpg',
      description: 'Maharashtrian Paithani saree with handwoven pallu.'
    },
    {
      name: 'Ruffle Georgette Saree',
      price: 3500,
      image: 'https://www.koskii.com/cdn/shop/products/koskii-skyblue-silverstonework-georgette-designer-saree-saus0029647_skyblue_4_1400x.jpg?v=1681370838',
      description: 'Stylish net saree with heavy embroidery.'
    }
  ];
}
