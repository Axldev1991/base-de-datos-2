// Seleccionamos la base de datos
use('base1');

// Borramos la colección 'libros' por si ya existía (así no se duplican los IDs)
db.libros.drop();

// Insertamos los documentos de tu imagen en la colección 'libros'
db.libros.insertMany([
  { _id: 1, titulo: 'El aleph', autor: 'Borges', editorial: ['Siglo XXI', 'Planeta'], precio: 23, cantidad: 50 },
  { _id: 2, titulo: 'Martin Fierro', autor: 'Jose Hernandez', editorial: ['Siglo XXI'], precio: 50, cantidad: 12 },
  { _id: 3, titulo: 'Aprenda PHP', autor: 'Mario Molina', editorial: ['Siglo XXI', 'Planeta'], precio: 50, cantidad: 20 },
  { _id: 4, titulo: 'Java en 10 minutos', editorial: ['Siglo XXI'], precio: 45, cantidad: 1 }
]);

// Verificamos que se insertaron bien
db.libros.find().pretty();
