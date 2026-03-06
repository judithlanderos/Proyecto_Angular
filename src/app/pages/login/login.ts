import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  correo: string = '';
  password: string = '';

  constructor(private router: Router){}

  iniciarSesion(event: Event){
    event.preventDefault();

    if(!this.correo || !this.password){
      alert("Todos los campos son obligatorios");
      return;
    }

    if(!this.correo.includes("@")){
      alert("Ingrese un correo válido");
      return;
    }
  const nombreGuardado = localStorage.getItem("nombreUsuario");

  if(nombreGuardado){
    localStorage.setItem("nombreUsuario", nombreGuardado);
  }
  
    alert("Inicio de sesión correcto");

    this.router.navigate(['/menu']);
  }

}