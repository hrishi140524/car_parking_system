import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProductDetailsComponent } from './pages/product-details/product-details.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent }, // default page
    { path: 'dashboard', component: DashboardComponent },
    { path: 'product-details/:id', component: ProductDetailsComponent }
];
