// src/app/personne.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // le service est disponible partout
})
export class PersonneService {
  private url = 'http://localhost:8080/personne'; // ton URL locale

  constructor(private http: HttpClient) {}

  getPersonne(): Observable<any> {
    return this.http.get<any>(this.url); // requête GET vers ton backend
  }
}
