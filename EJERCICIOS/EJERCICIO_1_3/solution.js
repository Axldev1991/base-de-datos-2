// Ejercicio 1.3
db = db.getSiblingDB('base1');

print("--- Punto 2: Imprimir todos los documentos ---");
// TODO: Imprimir todos los documentos de la colección 'articulos'.
printjson(db.articulos.find())

print("\n--- Punto 3: Imprimir que no son impresoras ---");
// TODO: Imprimir todos los documentos que NO tengan rubro 'impresora'.
printjson(
    db.articulos.find(
        {rubro:{$ne: "impresora"} }
    ).toArray()
)

print("\n--- Punto 4: Artículos del rubro mouse ---");
// TODO: Imprimir todos los artículos que pertenecen al rubro 'mouse'.
printjson(
    db.articulos.find(
        {rubro:{$eq: "mouse"} }
    ).toArray()
)

print("\n--- Punto 5: Precio >= 5000 ---");
// TODO: Imprimir artículos con precio mayor o igual a 5000.
printjson(
    db.articulos.find(
        {precio:{$gte: 5000} }
    ).toArray()
)

print("\n--- Punto 6: Impresoras con precio >= 3500 ---");
// TODO: Imprimir impresoras con precio >= 3500.
printjson(
    db.articulos.find({
        rubro: "impresora",
        precio: {$gte: 3500}
    }).toArray()
)

print("\n--- Punto 7: Stock entre 0 y 4 ---");
// TODO: Imprimir artículos con stock entre 0 y 4.
printjson(
    db.articulos.find(
        {stock:{$gte: 0,$lte: 4} }
    ).toArray()
)
