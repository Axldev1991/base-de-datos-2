// Setup Ejercicio 1.7: Medicamentos
db = db.getSiblingDB('base1');
db.medicamentos.drop();

db.medicamentos.insertMany([
  { _id: 1, nombre: 'Sertal', laboratorio: 'Roche', precio: 5.2, cantidad: 100 },
  { _id: 2, nombre: 'Buscapina', laboratorio: 'Roche', precio: 4.10, cantidad: 200 },
  { _id: 3, nombre: 'Amoxidal 500', laboratorio: 'Bayer', precio: 15.60, cantidad: 100 },
  { _id: 4, nombre: 'Paracetamol 500', laboratorio: 'Bago', precio: 1.90, cantidad: 200 },
  { _id: 5, nombre: 'Bayaspirina', laboratorio: 'Bayer', precio: 2.10, cantidad: 150 },
  { _id: 6, nombre: 'Amoxidal jarabe', laboratorio: 'Bayer', precio: 5.10, cantidad: 50 }
]);

print("✅ Colección 'medicamentos' creada.");
