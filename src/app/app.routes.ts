import { Routes } from '@angular/router';
import { HomePage } from './modules/home-page/home-page';
import { TestPage } from './modules/test-page/test-page';

export const routes: Routes = [


{   
    path:'',
    redirectTo:"home",
    pathMatch:"full"
},
{
    path:"home",
    component:HomePage
},
{
    path:"test",
    component:TestPage
}

];
