// Ejercicio 1.10
db = db.getSiblingDB('base1');

print("--- Punto 3: Temporadas de TBBT ---");
// TODO: Imprimir temporadas de 'The big bang theory'.
printjson(db.series.find(
    {titulo: "The big bang theory"},
    {temporada1: 1, temporada2: 1}
).toArray())

print("\n--- Punto 4: Capítulos T1 TBBT ---");
// TODO: Imprimir capítulos de la primera temporada de TBBT.
printjson(db.series.find(
    {titulo: "The big bang theory"},
    {temporada1: 1}
).toArray())

print("\n--- Punto 5: TWD T1 C1 ---");
// TODO: Imprimir solo el primer capítulo de la primera temporada de 'The Walking Dead'.
printjson(db.series.find(
    {titulo: 'The Walking Dead'},
    {"temporada1.capitulo1": 1}
).toArray())
