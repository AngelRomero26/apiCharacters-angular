import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-personajes',
  templateUrl: './personajes.component.html',
  styleUrls: ['./personajes.component.css']
})
export class PersonajesComponent implements OnInit {

  personaje: any; 
  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router) {
   }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.obtenerPersonaje(parseInt(id));
      }
    });
  }
  obtenerPersonaje(id: number): void {
    this.apiService.getPersonaje(id).subscribe(data => {
      this.personaje = data;
    });
  }

  volver() {
    this.router.navigate(['/']);
  }

}
