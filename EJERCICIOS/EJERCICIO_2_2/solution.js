// Ejercicio 2.2: Agrupamiento ($group)
db = db.getSiblingDB('base1');

print("--- Punto 1: Estudiantes por programa ---");
// TODO: Contar estudiantes por programa

print("\n--- Punto 2: Agrupación por mayoría de edad (18 años) ---");
// TODO: Agrupar por < 18 y >= 18 usando $push para las edades
// Tip: { $group: { _id: { $lt: ["$edad", 18] }, edades: { $push: "$edad" } } }

