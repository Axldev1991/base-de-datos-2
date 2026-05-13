// Ejercicio 1.6
db = db.getSiblingDB('base1');

print("--- Punto 3: Stock 0 para monitores ---");
// TODO: Fijar el stock en cero para todos los artículos del rubro monitor.
db.articulos.updateMany(
    {rubro: "monitor"},
    {$set: {stock: 0}}
)
printjson(db.articulos.find())

print("\n--- Punto 4: Campo pedir ---");
// TODO: Agregar campo 'pedir: true' para artículos con stock en 0.
db.articulos.updateMany(
    {stock: 0},
    {$set: {pedir: true}}
)
printjson(db.articulos.find())

print("\n--- Punto 5: Eliminar campo pedir ---");
// TODO: Eliminar el campo 'pedir' de todos los documentos.
db.articulos.updateMany(
    {},
    {$unset: {pedir: 1}}
)
printjson(db.articulos.find())
