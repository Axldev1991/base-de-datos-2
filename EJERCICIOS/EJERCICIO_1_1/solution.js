// Ejercicio 1.1
db = db.getSiblingDB('base1');

print("--- Punto 1: Insertar 2 documentos en clientes ---");
db.clientes.insertMany([
  { _id: 101, nombre: "Axel", email: "axel@example.com" },
  { _id: 102, nombre: "Test User", email: "test@example.com" }
]);

print("\n--- Punto 2: Intentar clave repetida (debería fallar) ---");
try {
    db.clientes.insertOne({ _id: 101, nombre: "Duplicado" });
} catch (e) {
    print("❌ Error capturado correctamente: " + e.message);
}

print("\n--- Punto 3: Mostrar todos los libros ---");
var libros = db.libros.find().toArray();
printjson(libros);
