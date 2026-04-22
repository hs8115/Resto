import { Component } from '@angular/core';
import { ReactiveFormsModule,FormGroup,FormControl } from '@angular/forms';
import { log } from 'node:console';
import { RestoService } from '../Service/resto.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {
showAlert:boolean=false;
  constructor(private resto:RestoService) {

  }

registerForm  = new FormGroup({
  name: new FormControl(''),
  email: new FormControl(''),
  password: new FormControl('')
})


  onSubmit(){
console.log(this.registerForm.value);
return this.resto.registeruser(this.registerForm.value).subscribe((result)=>{
  console.log(result);
   this.showAlert=true;
  this.registerForm.reset({});
  }
)
 

}
}