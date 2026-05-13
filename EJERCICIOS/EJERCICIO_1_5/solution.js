// Ejercicio 1.5
db = db.getSiblingDB('base1');

print("--- Punto 3: Modificar precio mouse ---");
// TODO: Modificar el precio del mouse 'LOGITECH M90' a 350.
db.articulos.updateOne(
    {nombre: "LOGITECH M90"},
    {$set: {precio: 350}}
)
printjson(db.articulos.find())

print("\n--- Punto 4: Fijar stock 0 ---");
// TODO: Fijar stock en 0 para el artículo con _id 6.
db.articulos.updateOne(
    {_id: 6},
    {$set: {stock: 0}}
)
printjson(db.articulos.find())

print("\n--- Punto 5: Agregar proveedores ---");
// TODO: Agregar el campo 'proveedores' con el array ['Martinez','Gutierrez'] al _id 6.
db.articulos.updateOne(
    {_id: 6},
    {$set: {proveedores: ['Martinez','Gutierrez']}}
)
printjson(db.articulos.find())

print("\n--- Punto 6: Eliminar campo proveedores ---");
// TODO: Eliminar el campo 'proveedores' del artículo con _id 6.
db.articulos.updateOne(
    {_id: 6},
    {$unset: {proveedores: 1}}
)
printjson(db.articulos.find())