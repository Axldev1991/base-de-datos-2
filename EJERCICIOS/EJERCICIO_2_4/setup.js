// Setup Ejercicio 2.4
db = db.getSiblingDB('base1');
db.departamentos.drop();
db.empleados.drop();

db.departamentos.insertMany([
  { _id: 1, nombre: 'Sistemas' },
  { _id: 2, nombre: 'Recursos Humanos' }
]);

db.empleados.insertMany([
  { _id: 101, nombre: 'Juan Perez', idDepto: 1 },
  { _id: 102, nombre: 'Ana Lopez', idDepto: 1 },
  { _id: 103, nombre: 'Pedro Gomez', idDepto: 2 }
]);

print("✅ Colecciones 'departamentos' y 'empleados' creadas.");
