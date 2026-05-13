// Ejercicio 2.3: Descomposición de Arrays ($unwind)
db = db.getSiblingDB('base1');

print("--- Punto 1: Estudiantes de USAL (year y number) ---");
// TODO: Mostrar year y number de los estudiantes de 'USAL' ordenados por number DESC
// Pasos: $match -> $unwind -> $sort -> $project

