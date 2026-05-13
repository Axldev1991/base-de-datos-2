// Ejercicio 1.4
db = db.getSiblingDB('base1');

print("--- Punto 2: Imprimir todos los documentos ---");
// TODO: Listar la colección 'articulos'.
printjson(db.articulos.find())

print("\n--- Punto 3: Borrar impresoras ---");
// TODO: Borrar los documentos cuyo rubro son impresoras (probar las dos sintaxis).
db.articulos.deleteMany({
    rubro: "impresora",
})
printjson(db.articulos.find())

print("\n--- Punto 4: Borrar _id >= 5 ---");
// TODO: Borrar todos los artículos con _id mayor o igual a 5.
db.articulos.deleteMany({
    _id: {$gte: 5}
})
printjson(db.articulos.find())
