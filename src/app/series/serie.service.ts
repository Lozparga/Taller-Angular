// src/app/series/serie.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Serie } from './serie';

// La ruta se ajusta para salir de 'app/series' y entrar a 'environments'
import { environment } from '../../environments/environment.development';

@Injectable({
    providedIn: 'root'
})
export class SerieService {
    // Usamos el baseUrl directamente ya que apunta al archivo JSON
    private apiUrl = environment.baseUrl; 

    constructor(private http: HttpClient) { }

    getSeries(): Observable<Serie[]> {
        // Obtenemos los datos y los tipamos como arreglo de Serie
        return this.http.get<Serie[]>(this.apiUrl);
    }
}


