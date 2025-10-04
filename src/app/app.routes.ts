import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Login } from './login/login';
import { Products } from './products/products';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Carts } from './carts/carts';
import { Kanjivaram } from './kanjivaram/kanjivaram';
import { Banarasi } from './banarasi/banarasi';
import { Chanderi } from './chanderi/chanderi';
import { Tussar } from './tussar/tussar';
import { Silk } from './silk/silk';
import { Georgette } from './georgette/georgette';
import { Cotton } from './cotton/cotton';
import { Linen } from './linen/linen';

export const routes: Routes = [
    {component:Navbar,path:'navbar'},
    {component:Login,path:'login'},
    {component:Products,path:'products'},
    {component:Home,path:''},
    {component:Dashboard,path:'dashboard'},
    {component:Carts,path:'carts'},
    {component:Kanjivaram,path:'kanjivaram'},
    {component:Banarasi,path:'banarasi'},
    {component:Chanderi,path:'chanderi'},
    {component:Tussar,path:'tussar'},
    {component:Silk,path:'silk'},
    {component:Georgette,path:'georgette'},
    {component:Cotton,path:'cotton'},
    {component:Linen,path:'linen'},

    
];
