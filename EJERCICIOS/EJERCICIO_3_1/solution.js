// Solución Ejercicio 3.1
db = db.getSiblingDB('base1');

// TODO: Crear índice único
db.usuarios.createIndex({ dni: 1 }, { unique: true });

// TODO: Verificar con explain
printjson(db.usuarios.find({ dni: 222 }).explain("executionStats"));

/*
Resultado esperado en explain:
- stage: "IXSCAN" (Indica que usó el índice)
- nReturned: 1
- totalDocsExamined: 1 (¡Eficiencia máxima!)
*/
