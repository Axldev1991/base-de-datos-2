// Ejercicio 2.2: Agrupamiento ($group)
db = db.getSiblingDB('base1');

print("--- Punto 1: Estudiantes por programa ---");
// TODO: Contar estudiantes por programa
db.estudiantes.aggregate([
  { 
    $group: { 
      _id: "$programa", 
      total: { $sum: 1 } 
    } 
  }
]);

/*
Resultado esperado Punto 1:
[
  { "_id": "Sistemas", "total": 3 },
  { "_id": "Industrial", "total": 1 }
]
*/

print("\n--- Punto 2: Agrupación por mayoría de edad (18 años) ---");
// TODO: Agrupar por < 18 y >= 18 usando $push para las edades
// Tip: { $group: { _id: { $lt: ["$edad", 18] }, edades: { $push: "$edad" } } }
db.estudiantes.aggregate([
  { 
    $group: { 
      _id: { $lt: ["$edad", 18] }, 
      edades: { $push: "$edad" } 
    } 
  }
]);

/*
Resultado esperado Punto 2:
[
  { "_id": false, "edades": [ 20, 22, 19 ] },
  { "_id": true, "edades": [ 17 ] } 
]
*/

