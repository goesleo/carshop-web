import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Carro } from './carro';
import  { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class CarrosService {
  private apiUrl = 'http://localhost:8080/carros';
  constructor(private http: HttpClient) {}
  listar(): Observable<Carro[]> {
    return this.http.get<Carro[]>(this.apiUrl);
  }
  salvar(carro: Carro): Observable<Carro> {
    return this.http.post<Carro>(this.apiUrl, carro);
  }
  
}
