import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup,FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-multiplicacion',
  imports: [FormsModule, ReactiveFormsModule,CommonModule],
  templateUrl: './multiplicacion.html',
  styleUrl: './multiplicacion.css'
})
export class Multiplicacion {
  formulario!:FormGroup;    //Aqui definimos la instancia de este objeto
  resultado!:number;
  constructor(){ }

  ngOnInit(): void {
    this.formulario = new FormGroup({
      numero1: new FormControl(''),
      numero2: new FormControl('')
    });

  }
  multNumeros():void{
    let n1 = this.formulario.value.numero1;
    let n2 = this.formulario.value.numero2;
    this.resultado = n1 * n2;
  }
}
