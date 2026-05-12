// Solución Ejercicio 1.11
db = db.getSiblingDB('base1');

print("--- Punto 3: Apellido y Fecha de Nacimiento ---");
db.alumnos.find({}, { apellido: 1, fechanacimiento: 1, _id: 0 }).forEach(printjson);

print("\n--- Punto 4: Ordenados por Fecha (DESC) ---");
db.alumnos.find().sort({ fechanacimiento: -1 }).forEach(printjson);

print("\n--- Punto 5: Nacidos a partir de 1970 ---");
db.alumnos.find({ fechanacimiento: { $gte: new Date(1970, 0, 1) } }).forEach(printjson);
