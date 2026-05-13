// Ejercicio 2.4: Joins entre Colecciones ($lookup)
db = db.getSiblingDB('base1');

print("--- Punto 1: Empleados del Departamento 1 ---");
// TODO: Unir departamentos con empleados y mostrar nombres de los empleados del Depto 1
// Pasos: $match (depto 1) -> $lookup -> $unwind -> $project -> $sort

