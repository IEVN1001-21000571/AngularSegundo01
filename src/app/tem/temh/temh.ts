import { Component, EventEmitter, Input, Output } from '@angular/core';
 
@Component({
  selector: 'app-temh',
  imports: [],
  templateUrl: './temh.html',
  styleUrl: './temh.css'
})
export class TemhComponent {
  @Input() mensaje!:string
 
  @Output() mensaje2 = new EventEmitter<string>()
 
  enviarMensaje(){
    this.mensaje2.emit("Hola desde hijo")
  }
}