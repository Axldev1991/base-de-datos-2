// Ejercicio 1.7
db = db.getSiblingDB('base1');

print("--- Punto 3: Roche Y precio < 5 ---");
// TODO: Consultar medicamentos con laboratorio 'Roche' y precio < 5.
printjson(db.medicamentos.find(
    {laboratorio: "Roche", precio: {$lt: 5}}
))

print("\n--- Punto 4: Roche O precio < 5 ---");
// TODO: Consultar medicamentos con laboratorio 'Roche' o precio < 5.
printjson(db.medicamentos.find(
    {$or: [
        {laboratorio: "Roche"},
        {precio: {$lt: 5}}
    ]}
))

print("\n--- Punto 5: NO sea Bayer ---");
// TODO: Mostrar medicamentos cuyo laboratorio NO sea 'Bayer'.
printjson(db.medicamentos.find(
    {laboratorio: {$ne: "Bayer"}}
))

print("\n--- Punto 6: Bayer Y cantidad NO 100 ---");
// TODO: Mostrar medicamentos de 'Bayer' con cantidad distinta a 100.
printjson(db.medicamentos.find(
    {$and: [
        {laboratorio: "Bayer"},
        {cantidad: {$ne: 100}}
    ]}
))

print("\n--- Punto 7: Eliminar Bayer Y precio > 10 ---");
// TODO: Eliminar medicamentos de 'Bayer' con precio > 10.
printjson(db.medicamentos.deleteMany(
    {$and: [
        {laboratorio: "Bayer"},
        {precio: {$gt: 10}}
    ]}
))

print("\n--- Punto 8: Actualizar Roche ---");
// TODO: Cambiar cantidad a 200 para medicamentos de 'Roche' con precio > 5.
printjson(db.medicamentos.updateMany(
    {$and: [
        {laboratorio: "Roche"},
        {precio: {$gt: 5}}
    ]},
    {$set: {cantidad: 200}}
))

print("\n--- Punto 9: Borrar Bayer O precio < 3 ---");
// TODO: Borrar medicamentos de 'Bayer' o con precio < 3.
printjson(db.medicamentos.deleteMany(
    {$or: [
        {laboratorio: "Bayer"},
        {precio: {$lt: 3}}
    ]}
))
