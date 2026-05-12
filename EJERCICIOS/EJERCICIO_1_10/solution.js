// Solución Ejercicio 1.10
db = db.getSiblingDB('base1');

print("--- Punto 3: Temporadas de TBBT ---");
db.series.find({ titulo: 'The big bang theory' }, { temporada1: 1, temporada2: 1, _id: 0 }).forEach(printjson);

print("\n--- Punto 4: Capítulos Temporada 1 de TBBT ---");
db.series.find({ titulo: 'The big bang theory' }, { temporada1: 1, _id: 0 }).forEach(printjson);

print("\n--- Punto 5: TWD T1 Cap 1 ---");
db.series.find({ titulo: 'The Walking Dead' }, { 'temporada1.0': 1, _id: 0 }).forEach(printjson);
