// Solución Ejercicio 1.7
db = db.getSiblingDB('base1');

print("--- Punto 3: Roche Y precio < 5 ---");
db.medicamentos.find({ $and: [{ laboratorio: 'Roche' }, { precio: { $lt: 5 } }] }).forEach(printjson);

print("\n--- Punto 4: Roche O precio < 5 ---");
db.medicamentos.find({ $or: [{ laboratorio: 'Roche' }, { precio: { $lt: 5 } }] }).forEach(printjson);

print("\n--- Punto 5: Lab NO sea Bayer ---");
db.medicamentos.find({ laboratorio: { $ne: 'Bayer' } }).forEach(printjson);

print("\n--- Punto 6: Bayer Y cantidad NO sea 100 ---");
db.medicamentos.find({ $and: [{ laboratorio: 'Bayer' }, { cantidad: { $ne: 100 } }] }).forEach(printjson);

print("\n--- Punto 7: Eliminar Bayer Y precio > 10 ---");
db.medicamentos.deleteMany({ $and: [{ laboratorio: 'Bayer' }, { precio: { $gt: 10 } }] });

print("\n--- Punto 8: Roche Y precio > 5 -> Cantidad = 200 ---");
db.medicamentos.updateMany(
    { $and: [{ laboratorio: 'Roche' }, { precio: { $gt: 5 } }] },
    { $set: { cantidad: 200 } }
);

print("\n--- Punto 9: Borrar Bayer O precio < 3 ---");
db.medicamentos.deleteMany({ $or: [{ laboratorio: 'Bayer' }, { precio: { $lt: 3 } }] });

print("\n--- Estado final ---");
db.medicamentos.find().forEach(printjson);
