// Setup Ejercicio 1.9: Libros Embebidos
db = db.getSiblingDB('base1');
db.libros.drop();

db.libros.insertMany([
  {
     _id: 1,
     titulo: 'El aleph',
     autor: { nombre: 'Borges', nacionalidad: 'Argentina' },
     editorial: ['Siglo XXI','Planeta'],
     precio: 20,
     cantidad: 50
  },
  {
     _id: 3, // El PDF salta del 1 al 3
     titulo: 'Aprenda PHP',
     autor: { nombre: 'Mario Molina', nacionalidad: 'Española' },
     editorial: ['Siglo XXI','Planeta'],
     precio: 50,
     cantidad: 20
  },
  {
     _id: 4,
     titulo: 'Java en 10 minutos',
     autor: { nombre: 'Java en 10 minutos', nacionalidad: 'Española' }, // Así está en el PDF
     editorial: ['Siglo XXI'],
     precio: 45,
     cantidad: 1
  }
]);

print("✅ Colección 'libros' (embebidos) creada.");
