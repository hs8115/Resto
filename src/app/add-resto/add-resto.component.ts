import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { RestoService } from '../Service/resto.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { validateHeaderValue } from 'node:http';

@Component({
  selector: 'app-add-resto',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-resto.component.html',
  styleUrl: './add-resto.component.css'
})

export class AddRestoComponent {
showAlert=false;
  constructor(private resto:RestoService,private router:Router) {

    
  }

addrestro = new FormGroup({
  name: new FormControl('', { validators: [Validators.required, Validators.minLength(3),Validators.maxLength(5)] }), 
  email: new FormControl('',{validators:[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]}),
  address: new FormControl('',{validators:[Validators.required]})
})
collectresto(){
  console.log(this.addrestro.value);
  this.resto.saveresto(this.addrestro.value).subscribe(respo=>
    {
      console.log(respo);
      this.showAlert=true;
      // this.router.navigate(['list'])
  })
  this.addrestro.reset({});
}

}
