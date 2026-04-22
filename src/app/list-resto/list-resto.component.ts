import { Component } from '@angular/core';
import { RestoService } from '../Service/resto.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-resto',
  imports: [CommonModule,RouterModule],
  templateUrl: './list-resto.component.html',
  styleUrl: './list-resto.component.css'
})
export class ListRestoComponent {


constructor( private resto:RestoService) {}

public collection: any[] = [];
selectedId!: number;
ngOnInit() {
  this.resto.getlist().subscribe((respo: any) => {
    console.log(respo);
    this.collection = respo;   
}
  )

}

deleteResto(id:number){
  this.resto.deleteresto(id).subscribe((repo)=>{
    console.log(repo);
    this.collection = this.collection.filter(item => item.id !== id);

  })
}

updateResto() {
  // this.resto.updateresto(  this.addrestro.value)
  //   .subscribe((repo) => {
  //     console.log(repo);
  //   });

}
}