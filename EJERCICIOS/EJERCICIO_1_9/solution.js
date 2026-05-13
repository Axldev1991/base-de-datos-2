// Ejercicio 1.9
db = db.getSiblingDB('base1');

print("--- Punto 3: Autores Argentinos ---");
// TODO: Imprimir libros de autores con nacionalidad 'Argentina'.
printjson(db.libros.find(
    {"autor.nacionalidad": "Argentina"}
))

print("\n--- Punto 4: Libros de Borges ---");
// TODO: Imprimir libros donde el nombre del autor sea 'Borges'.
printjson(db.libros.find(
    {"autor.nombre": {$eq: "Borges"}}
))

print("\n--- Punto 5: Españoles >= 50 ---");
// TODO: Imprimir libros de nacionalidad 'Española' con precio >= 50.
printjson(db.libros.find(
    {"autor.nacionalidad": {$eq: "Española"},
    precio: {$gte: 50}}
))
