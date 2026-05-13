// Solución Ejercicio 5.1
db = db.getSiblingDB('farmacia');

print("--- Reporte por Laboratorio ---");
// TODO: Implementar aggregate ([ $match, $group, $sort ])
db.medicamentos.aggregate([
    { 
        $match: { 
            precio: { $gt: 2 } 
        } 
    },
    { 
        $group: { 
            _id: "$laboratorio", 
            cantidad: { $sum: 1 }, 
            stockTotal: { $sum: "$stock" } 
        } 
    },
    { 
        $sort: { 
            cantidad: -1 
        } 
    }
]);

/*
Resultado esperado:
[
  { "_id": "Roche", "cantidad": 5, "stockTotal: 150 },
  { "_id": "Bayer", "cantidad": 3, "stockTotal: 80 }
]
*/
