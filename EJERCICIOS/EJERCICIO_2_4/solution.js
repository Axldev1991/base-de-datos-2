// Ejercicio 2.4: Joins entre Colecciones ($lookup)
db = db.getSiblingDB('base1');

print("--- Punto 1: Empleados del Departamento 1 ---");
// TODO: Unir departamentos con empleados y mostrar nombres de los empleados del Depto 1
db.departamentos.aggregate([
  { $match: { _id: 1 } },
  { 
    $lookup: {
      from: "empleados",
      localField: "_id",
      foreignField: "idDepto",
      as: "info_empleados"
    } 
  },
  { $unwind: "$info_empleados" },
  { 
    $project: { 
      _id: 0, 
      nombre_empleado: "$info_empleados.nombre" 
    } 
  }
]);

/*
Resultado esperado:
[
  { "nombre_empleado": "Juan" },
  { "nombre_empleado": "Ana" }
]
*/

