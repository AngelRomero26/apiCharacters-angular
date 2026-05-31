import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
 
  data: any[] = [];
  router: any;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.llenarData();
  }

  llenarData():void{
    this.apiService.getData().subscribe( data => {
      this.data = data;
      console.log(this.data)
    });  
  }

  irPersonaje(personaje: any): void {
    this.router.navigate(['/resultado', personaje.id]);
  }

}
