// Solución Ejercicio 2.5
db = db.getSiblingDB('base1');

var totalStock = 0;
// TODO: Implementar forEach
db.articulos.find().forEach(doc => {
    totalStock += doc.stock;
    print("Artículo: " + doc.nombre + " - Stock: " + doc.stock);
});

print("\nTotal Stock Acumulado: " + totalStock);

/*
Resultado esperado (en consola):
Artículo: Taladro - Stock: 20
Artículo: Amoladora - Stock: 30
...
Total Stock Acumulado: 50
*/
