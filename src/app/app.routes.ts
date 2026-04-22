import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { ListRestoComponent } from './list-resto/list-resto.component';
import { LoginComponent } from './login/login.component';
import { AddRestoComponent } from './add-resto/add-resto.component';
import { AppComponent } from './app.component';
import { EditRestoComponent } from './edit-resto/edit-resto.component';

export const routes: Routes = [

{ path: '', component: ListRestoComponent },  
{path:'add', component: AddRestoComponent},
{path:'list', component: ListRestoComponent},
{path:'login', component: LoginComponent},
{path:'register', component: RegisterComponent},
{path:'edit/:id', component: EditRestoComponent},


];
