// Solución Ejercicio 1.8
db = db.getSiblingDB('base1');

print("--- Punto 2: Solo _id y nombre ---");
db.articulos.find({}, { nombre: 1 }).forEach(printjson);

print("\n--- Punto 3: Impresoras (nombre y precio) ---");
db.articulos.find({ rubro: 'impresora' }, { nombre: 1, precio: 1, _id: 0 }).forEach(printjson);

print("\n--- Punto 4: Impresoras >= 3500 (id, nombre, precio, stock) ---");
db.articulos.find(
    { rubro: 'impresora', precio: { $gte: 3500 } },
    { nombre: 1, precio: 1, stock: 1 }
).forEach(printjson);

print("\n--- Punto 5: Monitores (nombre y precio) ordenados ASC ---");
db.articulos.find(
    { rubro: 'monitor' },
    { nombre: 1, precio: 1, _id: 0 }
).sort({ precio: 1 }).forEach(printjson);
