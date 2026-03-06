import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {

  nombre: string = '';
  correo: string = '';
  password: string = '';

  constructor(private router: Router){}

  registrar(event: Event){
  event.preventDefault();

  if(!this.nombre || !this.correo || !this.password){
    alert("Todos los campos son obligatorios");
    return;
  }

  if(!this.correo.includes("@")){
    alert("Ingrese un correo válido");
    return;
  }

  localStorage.setItem("nombreUsuario", this.nombre);

  alert("Registro exitoso");

  this.router.navigate(['/menu']);
}

}