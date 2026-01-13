import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- 1. Importar aqui
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Carro } from '../carro';
import { CarrosService } from '../carros';

@Component({
  selector: 'app-carros-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './carros-list.html',
  styleUrl: './carros-list.css'
})
export class CarrosList implements OnInit {

  carros: Carro[] = [];
  displayedColumns: string[] = ['modelo', 'placa', 'cor', 'ano', 'marca', 'acoes'];

  // 2. Injetar o 'cdr' (ChangeDetectorRef) no construtor
  constructor(private carrosService: CarrosService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.buscarCarros();
  }

  buscarCarros() {
    this.carrosService.listar().subscribe(dados => {
      this.carros = dados;
      console.log('Dados recebidos:', this.carros);
      
      // 3. Avisar o Angular que os dados mudaram e ele pode desenhar
      this.cdr.detectChanges();
    });
  }
}