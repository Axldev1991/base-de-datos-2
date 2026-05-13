// Ejercicio 1.8
db = db.getSiblingDB('base1');

print("--- Punto 2: Proyección _id y nombre ---");
// TODO: Imprimir todos los documentos mostrando solo _id y nombre.
printjson(db.articulos.find(
    {},
    {nombre: 1}
))

print("\n--- Punto 3: Impresoras (nombre y precio) ---");
// TODO: Imprimir impresoras mostrando solo nombre y precio (sin _id).
printjson(db.articulos.find(
    {rubro: "impresora"},
    {_id: 0, nombre: 1, precio: 1}
))

print("\n--- Punto 4: Impresoras >= 3500 ---");
// TODO: Imprimir impresoras con precio >= 3500 showing id, nombre, precio, stock.
printjson(db.articulos.find(
    {rubro: "impresora", precio: {$gte: 3500}},
    {_id: 1, nombre: 1, precio: 1, stock: 1}
))

print("\n--- Punto 5: Monitores ordenados ---");
// TODO: Imprimir monitores (nombre y precio) ordenados por precio ASC.
printjson(db.articulos.find(
    {rubro: "monitor"},
    {nombre: 1, precio: 1, _id: 0}
)).sort({precio: 1})
