# Ejercicio: Base de datos de Cineclub

## Objetivo
1. Crear una base de datos llamada `cineclub`.
2. Dentro de esta base de datos, crear dos colecciones:
   - `peliculas`
   - `funciones`

## Estructura de Colecciones

### Peliculas
Cada documento debe tener:
- `titulo` (string)
- `genero` (acción, comedia, drama, terror, etc.)
- `añoEstreno` (entero)
- `duraciónMinutos` (entero)
- `directores` (array de strings)
- `disponible` (booleano)
- `distribuidora` (objeto): `{ nombre (string), país (string), fundacion (entero) }`

### Funciones
Cada documento debe tener:
- `fecha` (ISODate)
- `sala` (string)
- `pelicula_id` (ObjectId que referencia a peliculas)
- `entradasVendidas` (entero)
- `precioEntrada` (entero)

## Tarea
Crear el script `.js` con la creación de la base de datos y las colecciones.
