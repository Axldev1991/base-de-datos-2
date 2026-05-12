// Solución Ejercicio 1.9
db = db.getSiblingDB('base1');

print("--- Punto 3: Autores Argentinos ---");
db.libros.find({ 'autor.nacionalidad': 'Argentina' }).forEach(printjson);

print("\n--- Punto 4: Libros de Borges ---");
db.libros.find({ 'autor.nombre': 'Borges' }).forEach(printjson);

print("\n--- Punto 5: Españoles >= 50 ---");
db.libros.find({ 
    'autor.nacionalidad': 'Española', 
    precio: { $gte: 50 } 
}).forEach(printjson);
