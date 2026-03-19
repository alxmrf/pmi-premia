import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from 'stream';

@Component({
  selector: 'botaoTop',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {

  @Input()
  txt!:string;

  @Input()
  lista_usuario!:string[];

  @Output() onClick =  new EventEmitter<any>()

  imprimirTexto(){
    console.log("texto")
  }


}
