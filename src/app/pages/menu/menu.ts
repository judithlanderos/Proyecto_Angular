import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  nombre: string = '';

  constructor(private router: Router){
    this.nombre = localStorage.getItem("nombreUsuario")  || '';
  }

  cerrarSesion(){
    localStorage.removeItem("nombreUsuario");
    this.router.navigate(['/']);
  }

}