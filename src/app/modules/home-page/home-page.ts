import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavBar } from '../../components/nav-bar/nav-bar';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule,ReactiveFormsModule,RouterModule,NavBar],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {

  formulario!:FormGroup
  formulario2!:FormGroup

  usuario =  "samuel"
  constructor(private fb:FormBuilder){

  }
  ngOnInit(){
      this.formulario = this.fb.group({
        teste:[""],
      })
  }
  printForm(){

      console.log(this.formulario.getRawValue().teste)

  }


}
