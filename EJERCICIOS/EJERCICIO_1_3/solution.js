// Solución Ejercicio 1.3
db = db.getSiblingDB('base1');

print("--- Listado de Artículos Cargados ---");
db.articulos.find().forEach(printjson);
