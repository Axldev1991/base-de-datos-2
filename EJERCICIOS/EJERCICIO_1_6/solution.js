// Solución Ejercicio 1.6
db = db.getSiblingDB('base1');

print("--- Punto 3: Stock 0 para monitores ---");
db.articulos.updateMany(
    { rubro: 'monitor' },
    { $set: { stock: 0 } }
);

print("\n--- Punto 4: Agregar campo 'pedir: true' si stock es 0 ---");
db.articulos.updateMany(
    { stock: 0 },
    { $set: { pedir: true } }
);

print("\n--- Punto 5: Eliminar campo 'pedir' ---");
db.articulos.updateMany(
    {},
    { $unset: { pedir: "" } }
);

db.articulos.find().forEach(printjson);
