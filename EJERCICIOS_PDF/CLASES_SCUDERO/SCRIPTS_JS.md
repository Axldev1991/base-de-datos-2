# Módulo: JavaScript en MongoDB (Scripts .js)

En MongoDB, las funciones son **ciudadanos de primera clase**, lo que nos permite usar lógica de programación compleja para procesar datos.

---

## 🏎️ 1. Procesamiento con Cursores ($forEach)
**Concepto:** Es la forma más eficiente. Procesa los documentos como un "stream" (flujo), sin cargar todo en la RAM.

### Ejemplo:
```js
db.articulos.find().forEach(function(doc) {
  print("Artículo: " + doc.nombre + " - Precio: " + doc.precio);
});
```
- **Uso:** Ideal para millones de documentos.
- **Callback:** La función que pasás se ejecuta una vez por cada documento.

---

## 🔄 2. Control Manual (hasNext / next)
**Concepto:** Usar un bucle `while` para tener control total sobre la iteración.

### Ejemplo:
```js
var cursor = db.articulos.find();
while (cursor.hasNext()) {
    var doc = cursor.next();
    printjson(doc);
}
```

---

## ⚠️ 3. Acceso Aleatorio (toArray)
**Concepto:** Convierte el cursor en un Array de JavaScript.
**¡PELIGRO!:** Si la colección es muy grande, podés agotar la memoria RAM del servidor.

### Ejemplo:
```js
var docs = db.articulos.find().toArray();
print("El segundo artículo es: " + docs[1].nombre); // Acceso por índice
```
- **Ventaja:** Podés ir hacia atrás y adelante en los datos.
- **Desventaja:** Carga todo de golpe en memoria.

---

## 📜 4. Estructura de un archivo .js para MongoDB
Para ejecutar un script desde la terminal: `mongosh "url_conexion" script.js`

```js
// 1. Conectar a la base específica
db = db.getSiblingDB('ARTICULOS');

// 2. Ejecutar lógica
var total = 0;
db.articulos.find().forEach(d => {
    total += d.precio;
});

print("El valor total del inventario es: " + total);
```

---

## 🧠 Pregunta de Examen:
**¿Por qué es preferible `forEach` sobre `toArray`?**
*Respuesta:* Porque `forEach` procesa los documentos uno por uno (streaming), siendo mucho más eficiente en el uso de memoria RAM, mientras que `toArray` intenta cargar todos los documentos simultáneamente, lo cual puede causar un desbordamiento de memoria (OOM) en colecciones grandes.
