// Setup Ejercicio Cineclub
// Este script crea la base de datos, colecciones y carga datos iniciales

db = db.getSiblingDB('cineclub');

// 1. Limpieza (Idempotencia)
db.peliculas.drop();
db.funciones.drop();

// 2. Carga de Películas
// Guardamos el resultado de insertMany para obtener los _id generados
const peliculasInsertadas = db.peliculas.insertMany([
  {
    titulo: "Mad Max: Fury Road",
    genero: "acción",
    añoEstreno: 2015,
    duraciónMinutos: 120,
    directores: ["George Miller"],
    disponible: true,
    distribuidora: { nombre: "Warner Bros", país: "USA", fundacion: 1923 }
  },
  {
    titulo: "Relatos Salvajes",
    genero: "drama",
    añoEstreno: 2014,
    duraciónMinutos: 122,
    directores: ["Damián Szifron"],
    disponible: true,
    distribuidora: { nombre: "Kramer & Sigman Films", país: "Argentina", fundacion: 2005 }
  }
]);

// 3. Carga de Funciones (Linkeadas por pelicula_id)
// Usamos los IDs obtenidos arriba para asegurar la integridad referencial
db.funciones.insertMany([
  {
    fecha: ISODate("2024-05-20T20:00:00Z"),
    sala: "Sala A",
    pelicula_id: peliculasInsertadas.insertedIds[0], // Referencia a Mad Max
    entradasVendidas: 45,
    precioEntrada: 1500
  },
  {
    fecha: ISODate("2024-05-21T22:30:00Z"),
    sala: "Sala B",
    pelicula_id: peliculasInsertadas.insertedIds[1], // Referencia a Relatos Salvajes
    entradasVendidas: 120,
    precioEntrada: 1800
  }
]);

print("✅ Base de datos 'cineclub' inicializada con éxito.");
print("🎬 Películas cargadas:", db.peliculas.countDocuments());
print("🎟️ Funciones programadas:", db.funciones.countDocuments());
