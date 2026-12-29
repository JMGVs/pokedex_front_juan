import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Entrenador {
  id: number;
  nombre: string;
  ciudad: string;
  descripcion: string;
  imagenUrl: string;
}

export interface Pokemon {
  id: number;
  nombre: string;
  tipo: string;
  tipoSecundario: string;
  descripcion: string;
  imagenUrl: string;
  nivel: number;
  hp: number;
  fechaCaptura: string;
  entrenador: Entrenador;
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  url = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Pokemon[]>(this.url + '/pokemon');
  }

  editarNivel(id: number, nivel: number) {
    return this.http.patch<Pokemon>(this.url + '/pokemon/' + id + '/nivel', { nivel: nivel });
  }

  eliminar(id: number) {
    return this.http.delete(this.url + '/pokemon/' + id);
  }

  listarEntrenadores() {
    return this.http.get<Entrenador[]>(this.url + '/entrenadores');
  }
    registrar(datos: object) {
    return this.http.post<Pokemon>(this.url + '/pokemon', datos);
  }
}