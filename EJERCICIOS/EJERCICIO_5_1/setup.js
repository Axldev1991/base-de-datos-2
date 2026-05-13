// Setup para Ejercicio 5.1
db = db.getSiblingDB('farmacia');
db.medicamentos.drop();
db.medicamentos.insertMany([
    { _id: 1, nombre: "Amoxidal", precio: 10, laboratorio: "Roche", stock: 100 },
    { _id: 2, nombre: "Ibupirac", precio: 5, laboratorio: "Pfizer", stock: 200 },
    { _id: 3, nombre: "Buscapina", precio: 1, laboratorio: "Roche", stock: 50 },
    { _id: 4, nombre: "Aspirina", precio: 3, laboratorio: "Bayer", stock: 300 }
]);
