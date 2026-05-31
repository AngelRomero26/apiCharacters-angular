import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  personajes = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, nombre: `Personaje ${i + 1}` }));
  seleccionarPersonaje = this.personajes[0].id;
  constructor(private apiService: ApiService,private router: Router) { }

  ngOnInit(): void {
  }

  verDetalle() {
    this.router.navigate([`/personaje/${this.seleccionarPersonaje}`]);
  }

 
}
