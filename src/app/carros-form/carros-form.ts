import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { Router, ActivatedRoute } from '@angular/router';
import { CarrosService } from '../carros';
import { Carro } from '../carro';

@Component({
  selector: 'app-carros-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule, MatCardModule],
  templateUrl: './carros-form.html',
  styleUrl: './carros-form.css'
})
export class CarrosForm implements OnInit {
  form: FormGroup;
  id: number = 0; 

  constructor(
    private fb: FormBuilder,
    private service: CarrosService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      modelo: ['', Validators.required],
      placa: ['', Validators.required],
      cor: ['', Validators.required],
      ano: [null, Validators.required],
      marca: ['', Validators.required], 
    });
  }

  ngOnInit(): void {
  }

  salvar() {
    
    if (this.form.valid) {
      const novoCarro: Carro = this.form.value;

      this.service.salvar(novoCarro).subscribe(() => {
        // Navega de volta para a lista
        this.router.navigate(['/carros']);
      });
    }
  }
    
  }
