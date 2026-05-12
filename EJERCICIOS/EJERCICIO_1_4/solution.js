// Solución Ejercicio 1.4
db = db.getSiblingDB('base1');

print("--- Punto 2: Listado completo ---");
db.articulos.find().forEach(printjson);

print("\n--- Punto 3: Borrar impresoras ---");
// Sintaxis 1: Explícita con $eq
db.articulos.deleteMany({ rubro: { $eq: 'impresora' } });
// Sintaxis 2: Simplificada
// db.articulos.deleteMany({ rubro: 'impresora' });

print("\n--- Punto 4: Borrar _id >= 5 ---");
db.articulos.deleteMany({ _id: { $gte: 5 } });

print("\n--- Estado final ---");
db.articulos.find().forEach(printjson);
