import { Component } from '@angular/core';
import { RestoService } from '../Service/resto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormGroup,FormControl } from '@angular/forms';

@Component({
  selector: 'app-edit-resto',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './edit-resto.component.html',
  styleUrl: './edit-resto.component.css'
})
export class EditRestoComponent {

  selectedId!: number;
  constructor(private resto: RestoService,
              private route: ActivatedRoute,private router:Router) { }

   form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    address: new FormControl('')
  });
   ngOnInit() {
    this.selectedId = Number(this.route.snapshot.paramMap.get('id'));

    this.resto.getById(this.selectedId).subscribe((data: any) => {
      this.form.patchValue(data);
    });
  }

  update() {
    this.resto.updateResto(this.selectedId, this.form.value)
      .subscribe(res => {
        console.log("Updated:", res);
        this.router.navigate(['/list']);
      });
  }
}


