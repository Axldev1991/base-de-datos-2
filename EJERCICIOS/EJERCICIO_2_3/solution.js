// Ejercicio 2.3: Descomposición de Arrays ($unwind)
db = db.getSiblingDB('base1');

print("--- Punto 1: Estudiantes de USAL (year y number) ---");
// TODO: Mostrar year y number de los estudiantes de 'USAL' ordenados por number DESC
db.universities.aggregate([
  { $match: { name: "USAL" } },
  { $unwind: "$students" },
  { $sort: { "students.number": -1 } },
  { 
    $project: { 
      _id: 0, 
      year: "$students.year", 
      number: "$students.number" 
    } 
  }
]);

/*
Resultado esperado:
[
  { "year": 2023, "number": 15 },
  { "year": 2023, "number": 10 }
]
*/

