// Ejercicio 2.1: Proyección, Ordenamiento y Límites
db = db.getSiblingDB('base1');

print("--- Punto 1: 3 estudiantes más jóvenes ---");
// TODO: Obtener nombre y edad de los 3 estudiantes más jóvenes (sin _id)
// Usar: aggregate([ { $project: ... }, { $sort: ... }, { $limit: ... } ])
db.estudiantes.aggregate([
  // Etapa 1: Definimos qué campos mostrar
  { 
    $project: { 
      nombre: 1, 
      edad: 1, 
      _id: 0 
    } 
  },
  // Etapa 2: Ordenamos por edad (1 = más joven primero)
  { 
    $sort: { 
      edad: 1 
    } 
  },
  // Etapa 3: Nos quedamos solo con los primeros 3
  { 
    $limit: 3 
  }
]);

/*
Resultado esperado:
[
  { "nombre": "Ana", "edad": 18 },
  { "nombre": "Maria", "edad": 19 },
  { "nombre": "Juan", "edad": 20 }
]
*/


