export class Zodiacocalculo {
  nombre: string = '';
  apaterno: string = '';
  amaterno: string = '';
  dia: number = 0;
  mes: number = 0;
  anio: number = 0;
  sexo: string = '';
 
  signo: string = '';
  imagen: string = '';
  edad: number = 0;
 
  CalculoZodiaco(): void {
  const signosChinos = [
      { animal: "Rata", img: "🐀" },
      { animal: "Buey", img: "🐂" },
      { animal: "Tigre", img: "🐅" },
      { animal: "Conejo", img: "🐇" }, 
      { animal: "Dragón", img: "./././assets/dragon.png" },
      { animal: "Serpiente", img: "🐍" },
      { animal: "Caballo", img: "🐎" },
      { animal: "Cabra", img: "🐐" },
      { animal: "Mono", img: "🐒" },
      { animal: "Gallo", img: "🐓" }, 
      { animal: "Perro", img: "🐕" }, 
      { animal: "Cerdo", img: "🐖" }  
  ];
 
    const actual = new Date().getFullYear();
    this.edad = actual - this.anio;
    const indice = (this.anio - 4) % 12;
    const signo = signosChinos[indice];
 
    this.signo = signo.animal;
    this.imagen = signo.img;
  }
}