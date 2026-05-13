// Ejercicio 1.2
db = db.getSiblingDB('blog');
db.dropDatabase()
print("--- Punto 2: Insertar post ---");
// TODO: Agregar una colección llamada 'posts' e insertar 1 documento con estructura a elección.
db.posts.insertOne(
    {
        _id: 1,
        titulo: "mi primer post",
        categoria: "novedades",
        autor: "Axel"
    }
)

printjson(db.posts.find())

print("\n--- Punto 3: Listar bases de datos ---");
// TODO: Mostrar todas las bases de datos actuales.
printjson(db.getMongo().getDBNames())

print("\n--- Punto 4: Eliminar colección posts ---");
// TODO: Eliminar la colección 'posts'.
db.posts.drop()

print("\n--- Punto 5: Eliminar base de datos ---");
// TODO: Eliminar la base de datos 'blog'.
db.dropDatabase()
printjson(db.getMongo().getDBNames())
