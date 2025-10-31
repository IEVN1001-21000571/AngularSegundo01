import { Component } from '@angular/core';
import { TemhComponent } from '../temh/temh';
 
@Component({
  selector: 'app-temp',
  imports: [TemhComponent],
  templateUrl: './temp.html',
  styleUrl: './temp.css'
})
export class TempComponent {
  title: string='Hola desde papa';
  mensaje2:string=''
 
  recibirMensaje($event: string){
    this.mensaje2 = $event
  }
}