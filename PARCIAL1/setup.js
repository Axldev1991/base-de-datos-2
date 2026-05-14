db = db.getSiblingDB('cineclub');

db.peliculas.drop();
db.funciones.drop();

let peliculas = db.peliculas.insertMany([
    {
        _id: 1,
    titulo: "Robocop",
    genero: "Accion",
    anoEstreno: 1985,
    duracionMinutos: 120,
    directores: ["Juan Carlos Cop", "Pepe Robo"],
    disponible: true,
    distribuidora: {
        nombre: "Warner",
        pais: "USA",
        fundacion: 1930 
    }
},{
    _id: 2,
    titulo: "El señor de los Anillos de bodas",
    genero: "Romance",
    anoEstreno: 2030,
    duracionMinutos: 520,
    directores: ["Saulo Fernandez", "Axl Apruebamaterias"],
    disponible: true,
    distribuidora: {
        nombre: "UTN",
        pais: "Argentina",
        fundacion: 2126 
    }
},{
    _id: 3,
    titulo: "Megamente",
    genero: "Infantil",
    anoEstreno: 2010,
    duracionMinutos: 90,
    directores: ["Mateo Mentebuena"],
    disponible: false,
    distribuidora: {
        nombre: "Fox",
        pais: "Uruguay",
        fundacion: 2000 
    }
}
])

let funciones = db.funciones.insertMany([
    {
        _id: 1,
        fecha: "10-10-2024",
        sala: "Sala 1",
        pelicula_id: peliculas.insertedIds[0],
        entradasVendidas: 50,
        precioEntrada: 100
    },
    {
        _id: 2,
        fecha: "1-3-2025",
        sala: "Sala 2",
        pelicula_id: peliculas.insertedIds[1],
        entradasVendidas: 2000,
        precioEntrada: 10
    },
    {
        _id: 3,
        fecha: "19-5-2026",
        sala: "Sala 3",
        pelicula_id: peliculas.insertedIds[2],
        entradasVendidas: 300,
        precioEntrada: 90
    },{
        _id: 4,
        fecha: "1-3-2025",
        sala: "Sala 2",
        pelicula_id: peliculas.insertedIds[1],
        entradasVendidas: 2000,
        precioEntrada: 10
    },

])