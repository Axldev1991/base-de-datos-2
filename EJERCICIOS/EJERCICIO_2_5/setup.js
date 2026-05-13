// Setup para Ejercicio 2.5
db = db.getSiblingDB('base1');
db.articulos.drop();
db.articulos.insertMany([
    { _id: 1, nombre: "Martillo", precio: 500, stock: 10 },
    { _id: 2, nombre: "Destornillador", precio: 200, stock: 50 },
    { _id: 3, nombre: "Llave Inglesa", precio: 800, stock: 5 }
]);
