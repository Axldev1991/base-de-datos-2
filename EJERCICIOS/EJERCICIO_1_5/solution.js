// Solución Ejercicio 1.5
db = db.getSiblingDB('base1');

print("--- Punto 3: Modificar precio mouse ---");
db.articulos.updateOne(
    { nombre: 'LOGITECH M90' },
    { $set: { precio: 350 } }
);

print("\n--- Punto 4: Stock 0 para _id 6 ---");
db.articulos.updateOne(
    { _id: 6 },
    { $set: { stock: 0 } }
);

print("\n--- Punto 5: Agregar proveedores ---");
db.articulos.updateOne(
    { _id: 6 },
    { $set: { proveedores: ['Martinez','Gutierrez'] } }
);

print("\n--- Punto 6: Eliminar campo proveedores ---");
db.articulos.updateOne(
    { _id: 6 },
    { $unset: { proveedores: "" } }
);

db.articulos.find({_id: 6}).forEach(printjson);
