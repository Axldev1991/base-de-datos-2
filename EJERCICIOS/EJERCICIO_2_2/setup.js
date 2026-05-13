// Setup Ejercicio 2.2 (Mismos datos que 2.1)
db = db.getSiblingDB('base1');
db.estudiantes.drop();

db.estudiantes.insertMany([
  { nombre: 'Juan', edad: 20, programa: 'Sistemas' },
  { nombre: 'Ana', edad: 18, programa: 'Sistemas' },
  { nombre: 'Pedro', edad: 22, programa: 'Industrial' },
  { nombre: 'Maria', edad: 19, programa: 'Sistemas' }
]);

print("✅ Colección 'estudiantes' creada.");
