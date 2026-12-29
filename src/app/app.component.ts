import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Entrenador, Pokemon, PokemonService } from './pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  pokemones: Pokemon[] = [];
  entrenadores: Entrenador[] = [];

  tipos = ['Agua', 'Dragón', 'Eléctrico', 'Fantasma', 'Fuego', 'Hielo',
    'Normal', 'Planta', 'Psíquico', 'Roca', 'Tierra', 'Veneno', 'Volador'];
  tipo = ''; // vacío significa todos

  elegido: Entrenador | null = null; // personaje marcado en la primera pantalla
  dentro = false;                    // cambia a true al presionar Seleccionar

  aEliminar: Pokemon | null = null; // abre la ventana para confirmar
  subio: Pokemon | null = null;     // abre la ventana de felicidades

  constructor(private pokemonService: PokemonService) {
    this.cargar();
    this.pokemonService.listarEntrenadores().subscribe(datos => {
      this.entrenadores = datos;
    });
  }

  cargar() {
    this.pokemonService.listar().subscribe(datos => {
      this.pokemones = datos;
    });
  }

  entrar() {
    this.dentro = true;
  }

  subirNivel(pokemon: Pokemon) {
    this.pokemonService.editarNivel(pokemon.id, pokemon.nivel + 1).subscribe({
      next: actualizado => {
        this.subio = actualizado;
        this.cargar();
      },
      error: () => alert('No se pudo subir de nivel')
    });
  }

  confirmarEliminar() {
    this.pokemonService.eliminar(this.aEliminar!.id).subscribe({
      next: () => {
        this.aEliminar = null;
        this.cargar();
      },
      error: () => alert('No se pudo eliminar')
    });
  }

  cuantos(entrenador: Entrenador) {
    return this.pokemones.filter(p => p.entrenador.id === entrenador.id).length;
  }

  // Pokémon del personaje elegido, y del tipo elegido si hay uno
  get filtrados() {
    return this.pokemones.filter(p =>
      p.entrenador.id === this.elegido?.id &&
      (this.tipo === '' || p.tipo === this.tipo || p.tipoSecundario === this.tipo)
    );
  }
}