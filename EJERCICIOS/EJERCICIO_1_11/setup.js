// Setup Ejercicio 1.11: Alumnos
db = db.getSiblingDB('base1');
db.alumnos.drop();

db.alumnos.insertMany([
  {
    _id: 20456123,
    apellido: 'Gonzalez',
    nombre: 'Ana',
    domicilio: 'Colon 123',
    fechanacimiento: new Date(1990, 7, 15)
  },
  {
    _id: 45123845,
    apellido: 'Juarez',
    nombre: 'Bernardo',
    domicilio: 'Sucre 456',
    fechanacimiento: new Date(1964, 0, 1)
  },
  {
    _id: 16567512,
    apellido: 'Perez',
    nombre: 'Laura',
    domicilio: '21 de Septiembre 3233',
    fechanacimiento: new Date(1972, 3, 2)
  }
]);

print("✅ Colección 'alumnos' creada.");
