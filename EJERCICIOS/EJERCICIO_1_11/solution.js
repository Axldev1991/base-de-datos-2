// Ejercicio 1.11
db = db.getSiblingDB('base1');

print("--- Punto 3: Apellido y Fecha ---");
// TODO: Imprimir apellido y fecha de nacimiento.
printjson(db.alumnos.find(
    {},
    {apellido: 1, fechanacimiento: 1, _id: 0}
).toArray())

print("\n--- Punto 4: Ordenar por fecha DESC ---");
// TODO: Imprimir datos ordenados por fecha de nacimiento (mayor a menor).
printjson(db.alumnos.find(
).sort({fechanacimiento: -1}).toArray())

print("\n--- Punto 5: Nacidos >= 1970 ---");
// TODO: Imprimir alumnos que nacieron a partir de 1970.
printjson(db.alumnos.find(
    { fechanacimiento: { $gte: new Date(1970, 0, 1) } }
).toArray());


