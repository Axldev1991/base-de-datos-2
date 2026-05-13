// Ejercicio 1.1
db = db.getSiblingDB('base1');

print("--- Punto 1: Insertar 2 documentos en libros ---");
// TODO: Insertar 2 documentos en la colección 'libros' con _id no repetidos.
db.libros.insertMany(
  [{
    _id: 4,
    titulo: "El Zahir",
    autor: "Cohelo",
    editorial: "NuevaEditorial",
    precio: 50,
    cantidad: 25
  },
  {
    _id: 5,
    titulo: "El Librote",
    autor: "Caste",
    editorial: "EditorialTest",
    precio: 10,
    cantidad: 15
  }]
)
printjson(db.libros.find())

print("\n--- Punto 2: Intentar clave repetida (debería fallar) ---");
// TODO: Intentar insertar otro documento con un _id que ya exista y capturar el error.
// db.libros.insertOne(
//   {
//     _id: 2,
//     titulo: "El Zahir",
//     autor: "Cohelo",
//     editorial: "NuevaEditorial",
//     precio: 50,
//     cantidad: 25
//   }
// )

print("\n--- Punto 3: Mostrar todos los libros ---");
// TODO: Consultar y mostrar todos los documentos de la colección 'libros'.
printjson(db.libros.find())
