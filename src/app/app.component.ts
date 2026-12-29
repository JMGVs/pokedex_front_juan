import { Component } from '@angular/core';
import { Entrenador, Pokemon, PokemonService } from './pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  pokemones: Pokemon[] = [];
  entrenadores: Entrenador[] = [];

  elegido: Entrenador | null = null; // personaje marcado en la primera pantalla
  dentro = false;                    // cambia a true al presionar Seleccionar

  constructor(private pokemonService: PokemonService) {
    this.pokemonService.listar().subscribe(datos => {
      this.pokemones = datos;
    });
    this.pokemonService.listarEntrenadores().subscribe(datos => {
      this.entrenadores = datos;
    });
  }

  entrar() {
    this.dentro = true;
  }

  cuantos(entrenador: Entrenador) {
    return this.pokemones.filter(p => p.entrenador.id === entrenador.id).length;
  }
}