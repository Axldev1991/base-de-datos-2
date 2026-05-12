// Ejercicio 1.2
db = db.getSiblingDB('blog');

print("--- Punto 2: Insertar post ---");
db.posts.insertOne({
    titulo: "Mi primer post",
    contenido: "Aprendiendo MongoDB en la UTN",
    fecha: new Date(),
    tags: ["estudio", "mongodb"]
});

print("\n--- Punto 3: Listar bases de datos ---");
var dbs = db.adminCommand({ listDatabases: 1 });
printjson(dbs.databases.map(d => d.name));

print("\n--- Punto 4: Eliminar colección posts ---");
db.posts.drop();
print("✅ Colección 'posts' eliminada.");
