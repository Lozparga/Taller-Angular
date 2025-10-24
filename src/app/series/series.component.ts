// src/app/series/series.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common'; // NgClass es para el cambio de columna
import { Serie } from './serie';
import { SerieService } from './serie.service';

@Component({
    selector: 'app-series',
    standalone: true,
    // Importamos CommonModule y NgClass para la directiva [ngClass]
    imports: [CommonModule, NgClass], 
    templateUrl: './series.component.html',
    styleUrls: ['./series.component.css'] // Estilos de la tabla/card
})
export class SeriesComponent implements OnInit {
    
    series: Serie[] = [];
    selectedSerie: Serie | null = null; 
    
    // Bandera para controlar la visibilidad y el tamaño de la columna
    isDetailVisible: boolean = false; 

    constructor(private serieService: SerieService) { }

    ngOnInit() {
        this.getSeries();
    }
    
    getSeries() {
        this.serieService.getSeries().subscribe({
            next: (series: Serie[]) => { 
                this.series = series;
            },
            error: (err) => {
                console.error("Error al obtener las series de la API:", err);
            }
        });
    }

    // Al seleccionar una serie, actualizamos el estado y hacemos visible el detalle
    selectSerie(serie: Serie): void {
        this.selectedSerie = serie;
        this.isDetailVisible = true;
    }

    // Cálculo del promedio de temporadas
    get averageSeasons(): string {
        if (!this.series.length) return "0.00";
        const totalSeasons = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
        return (totalSeasons / this.series.length).toFixed(2);
    }
}