import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Town { label: string; code: string; }
interface Province { label: string; code: string; towns: Town[]; }
interface Comunidad { label: string; code: string; provinces: Province[]; }

@Component({
  selector: 'app-provincias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './provincias.html',
  styleUrl: './provincias.css'
})

export class ProvinciasComponent implements OnInit {
  private http = inject(HttpClient);

  datosCompletos = signal<Comunidad[]>([]);
  listaProvincias = signal<Province[]>([]);
  listaPoblaciones = signal<Town[]>([]);

  selCCAA = signal<Comunidad | null>(null);
  selProvincia = signal<Province | null>(null);
  selPoblacion = signal<Town | null>(null);

  ngOnInit() {
    this.http.get<Comunidad[]>('/arbol.json').subscribe(data => {
      this.datosCompletos.set(data);
    });
  }

  cambioCCAA() {
    const comunidad = this.selCCAA();
    
    if (comunidad) {
      this.listaProvincias.set(comunidad.provinces);
    } else {
      this.listaProvincias.set([]);
    }

    this.selProvincia.set(null);
    this.listaPoblaciones.set([]);
    this.selPoblacion.set(null);
  }

  cambioProvincia() {
    const provincia = this.selProvincia();

    if (provincia) {
      this.listaPoblaciones.set(provincia.towns);
    } else {
      this.listaPoblaciones.set([]);
    }

    this.selPoblacion.set(null);
  }
}