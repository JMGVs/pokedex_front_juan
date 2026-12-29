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
  tipo = '';   // vacío significa todos
  buscar = ''; // nombre o nivel que se escribe en el buscador
  orden = '';  // vacío, 'mayor' o 'menor'

  elegido: Entrenador | null = null; // personaje marcado en la primera pantalla
  dentro = false;                    // cambia a true al presionar Seleccionar

  // imágenes que se pueden elegir en el formulario
  imagenes = ['squirtle', 'growlithe', 'cubone', 'ditto',
    'eevee', 'vaporeon', 'jolteon', 'flareon',
    'charmander', 'raichu', 'vulpix', 'jigglypuff', 'meowth',
    'psyduck', 'abra', 'geodude', 'ponyta', 'gastly',
    'onix', 'koffing', 'chansey', 'horsea', 'staryu',
    'electabuzz', 'magmar', 'magikarp', 'dratini', 'mew'
  ].map(nombre => 'assets/pokemon/' + nombre + '.png');

  mostrarFormulario = false;
  nuevo = this.pokemonVacio();
  errores: any = {}; // mensajes que manda el backend, uno por campo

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
    this.mostrarFormulario = false;
    this.dentro = true;
  }

  pokemonVacio() {
    return {
      nombre: '', tipo: '', tipoSecundario: '', descripcion: '',
      imagenUrl: '', nivel: 1, hp: 100, fechaCaptura: ''
    };
  }

  abrirFormulario() {
    this.nuevo = this.pokemonVacio();
    this.errores = {};
    this.mostrarFormulario = true;
  }

  // si el segundo tipo quedó igual al primero, lo quita
  cambioTipo() {
    if (this.nuevo.tipoSecundario === this.nuevo.tipo) {
      this.nuevo.tipoSecundario = '';
    }
  }

  registrar() {
    const datos = {
      ...this.nuevo,
      tipoSecundario: this.nuevo.tipoSecundario || null,
      descripcion: this.nuevo.descripcion || null,
      imagenUrl: this.nuevo.imagenUrl || null,
      fechaCaptura: this.nuevo.fechaCaptura || null,
      entrenadorId: this.elegido!.id // se guarda con tu personaje
    };

    this.pokemonService.registrar(datos).subscribe({
      next: () => {
        this.mostrarFormulario = false;
        this.tipo = '';
        this.buscar = '';
        this.cargar();
      },
      error: respuesta => {
        this.errores = respuesta.error?.errores ?? {};
        if (Object.keys(this.errores).length === 0) {
          alert('No se pudo registrar el Pokémon');
        }
      }
    });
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

  // Pokémon del personaje elegido, con el tipo, la búsqueda y el orden
  get filtrados() {
    const texto = this.buscar.trim().toLowerCase();

    const lista = this.pokemones.filter(p =>
      p.entrenador.id === this.elegido?.id &&
      (this.tipo === '' || p.tipo === this.tipo || p.tipoSecundario === this.tipo) &&
      (p.nombre.toLowerCase().includes(texto) || String(p.nivel) === texto)
    );

    if (this.orden === 'mayor') {
      lista.sort((a, b) => b.nivel - a.nivel);
    }
    if (this.orden === 'menor') {
      lista.sort((a, b) => a.nivel - b.nivel);
    }
    return lista;
  }
}