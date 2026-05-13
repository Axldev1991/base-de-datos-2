// Setup Ejercicio 2.3
db = db.getSiblingDB('base1');
db.universities.drop();

db.universities.insertOne({
  name: 'USAL',
  students: [
    { name: 'Pepe', number: 10, year: 2023 },
    { name: 'Lola', number: 15, year: 2023 }
  ]
});

print("✅ Colección 'universities' creada.");
