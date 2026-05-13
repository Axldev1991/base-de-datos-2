// Ejercicio 3.2: Índices de Texto (Búsqueda Semántica)
db = db.getSiblingDB('base1');

print("--- Punto 1: Crear índice de texto ---");
// Creá un índice de tipo text para el campo 'titulo' con lenguaje 'spanish'
db.libros.createIndex({ titulo: "text" }, { default_language: "spanish" });

print("\n--- Punto 2: Búsqueda con $text ---");
// Realizá una búsqueda usando el operador $text y $search
db.libros.find({ $text: { $search: "anillos" } });

/*
Resultado esperado:
[
  { "_id": ..., "titulo": "El señor de los anillos", "score": 1.1 },
  ...
]
*/
