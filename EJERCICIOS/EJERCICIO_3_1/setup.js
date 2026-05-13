// Setup para Ejercicio 3.1
db = db.getSiblingDB('base1');
db.usuarios.drop();
db.usuarios.insertMany([
    { dni: 111, nombre: "Ana" },
    { dni: 222, nombre: "Juan" },
    { dni: 333, nombre: "Pedro" }
]);
