// src/app/app.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SeriesComponent } from './series/series.component'; // Importar el componente de la tabla

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
    imports: [
        CommonModule,
        RouterOutlet,
        SeriesComponent // Habilita el uso de <app-series> en el HTML
    ],
})
export class App { 
    title = 'Lista de Series de TV';
}