# 📦 MongoDB Cheatsheet

## 🗂️ Base de datos

```js
use nombreDB
```
Posiciono en una base de datos o la creo si no existe.

---

## 📥 Inserts

### insertOne()
Inserta 1 documento en una colección / También crea la colección si no existe.

```js
db.libros.insertOne({
  codigo: 1,
  nombre: "El Aleph",
  autor: "Borges",
  editoriales: ["Planeta", "Siglo XXI"]
})
```

---

### insertMany()
Inserta muchos documentos en una colección / También crea la colección.

```js
db.libros.insertMany([ {...}, {...} ])
```

---

## 📄 Consultas

### find()
Consultar los documentos de una colección.

```js
db.libros.find()
```

---

### show collections
Muestra las colecciones existentes en la base de datos actual.

```bash
show collections
```

---

## 🆔 _id

Nos permite controlar los campos clave únicos para cada documento.  
Si no lo defino, MongoDB le asigna uno automáticamente.

---

## ❌ Eliminación

### deleteMany()
Borra los documentos de una colección.

```js
db.libros.deleteMany({})
db.libros.deleteMany({ rubro: { $eq: 'impresora' } }) // borrado explícito
db.libros.deleteMany({ rubro: 'impresora' }) // borrado implícito
```

---

### deleteOne()
Borra un documento específico de la colección.

```js
db.coleccion.deleteOne({ _id: 5, nombre: 'Ej' })
```

---

### drop()
Borra la colección + todos sus datos.

```js
db.articulos.drop()
```

---

### dropDatabase()
Borra la base de datos activa.

```js
db.dropDatabase()
```

---

## ⚖️ Operadores

- $eq → equal → igual  
- $lt → less than → menor que  
- $lte → less than equal → menor o igual que  
- $gt → greater than → mayor que  
- $gte → greater than equal → mayor o igual que  
- $ne → not equal → distinto  
- $in → in → dentro de  
- $nin → not in → no dentro de  

### Ejemplos

```js
db.libros.find({ precio: { $eq: 50 } }) // igualdad
db.libros.find({ precio: { $lt: 100, $gt: 60 } }) // menor a 100 y mayor a 60
db.libros.find({ editorial: { $in: ['Siglo XXI'] } }) // buscar en array
```

---

## ✏️ Updates

### updateOne()

Actualiza el primer documento que cumpla la condición.  
Si la condición está vacía `{}`, afecta al primero que encuentre.

```js
db.libros.updateOne(
  { _id: { $eq: 1 } },
  { $set: { precio: 15, cantidad: 1 } }
)
```

---

### Agregar campo

```js
db.libros.updateOne(
  { _id: { $eq: 1 } },
  { $set: { descripcion: 'Es un libro' } }
)
```

---

### Eliminar campo

```js
db.libros.updateOne(
  { _id: { $eq: 1 } },
  { $unset: { descripcion: "" } }
)
// $unset elimina el campo, no importa el valor que le pongas
```

---

### Arrays

```js
// $push agrega un elemento a un array
db.libros.updateOne(
  { _id: { $eq: 1 } },
  { $push: { editorial: 'Atlántida' } }
)

// $pull elimina un elemento de un array (requiere el valor)
db.libros.updateOne(
  { _id: { $eq: 1 } },
  { $pull: { editorial: 'Atlántida' } }
)
```

---

### updateMany()

Actualiza varios documentos a la vez.

```js
db.libros.updateMany({}, { $inc: { precio: 10 } }) // suma 10
db.libros.updateMany({}, { $inc: { precio: -10 } }) // resta 10
```

```js
db.libros.updateMany(
  { cantidad: { $eq: 0 } },
  { $set: { faltantes: true } }
)
```

```js
db.libros.updateMany(
  { cantidad: { $eq: 0 } },
  { $unset: { faltantes: true }, $set: { cantidad: 100 } }
)
// Se pueden combinar múltiples operadores en una misma actualización
```

---

## 🔗 Condiciones lógicas

```js
db.libros.find({
  $and: [{ precio: 50 }, { cantidad: 20 }]
})
```

```js
db.libros.find({
  $or: [{ precio: { $gte: 50 } }, { cantidad: { $eq: 1 } }]
})
```

```js
db.libros.find({
  precio: { $not: { $gte: 50 } }
})
```

---

## 🔄 Ordenamiento

```js
db.libros.find().sort({ titulo: 1 })  // ascendente
db.libros.find().sort({ titulo: -1 }) // descendente
```

---

## 📊 Otros

```js
db.libros.find().limit(2) // muestra solo 2 documentos
```

```js
db.libros.find({}, { titulo: 1, autor: 1, _id: 0 })
// 1 = mostrar campo
// 0 = ocultar campo
```

```js
db.articulos.find().count()
// cantidad de documentos que devuelve la query
```

---

## 📍 Consultas especiales

```js
// Campo dentro de objeto
db.libros.find({ "autor.nacionalidad": "Argentina" })
```

```js
// Acceso a posición de array
db.posts.find({ "comentarios.0.autor": "Pablor Rodriguez" })
```

---

# 🔬 Aggregation

```js
db.orders.aggregate([
  { $match: { status: "A" }},
  { $group: { _id: "$cust_id", total: { $sum: "$amount" }}}
])
```

### Conceptos

- aggregate() → ejecuta una pipeline (una serie de etapas) y devuelve un resultado procesado tipo resumen.
- $match → filtra documentos antes de procesarlos.
- $group → agrupa documentos según una expresión (_id define el criterio de agrupación).
- $sum → suma valores dentro de cada grupo.

---

## 🧮 Operadores de Aggregation

### $count

```js
{ $count: "Estudiantes menores a 20 años" }
```

Devuelve:

```json
[{ "Estudiantes menores a 20 años": 3 }]
```

Es similar a `.count()` pero dentro de aggregation.

---

### $project

Permite seleccionar los campos a mostrar.

```js
db.estudiantes.aggregate([
  { $project: { nombre: 1, _id: 0 }}
])
```

### Alias

```js
db.estudiantes.aggregate([
  { $project: { _id: 0, Nom: "$nombre", Ape: "$apellido" }}
])
```

---

### $concat

Concatena valores.

```js
db.estudiantes.aggregate([
  {
    $project: {
      _id: 0,
      Nombre_Completo: {
        $concat: ["$nombre", " ", "$apellido"]
      }
    }
  }
])
```

---

### $sort

```js
db.estudiantes.aggregate([
  { $project: { nombre: 1, _id: 0 }},
  { $sort: { edad: 1 }}
])
```

---

### $skip y $limit

```js
db.estudiantes.aggregate([
  { $project: { nombre: 1, _id: 0 }},
  { $sort: { edad: 1 }},
  { $skip: 2 },
  { $limit: 3 }
])
```

---

### $group

```js
db.estudiantes.aggregate([
  { $group: { _id: '$programa', count: { $sum: 1 }}}
])
```

```js
db.estudiantes.aggregate([
  { $group: { _id: '$programa', count: { $count: {} }}}
])
```

- `_id` define cómo se agrupan los documentos.
- `$sum: 1` cuenta manualmente.
- `$count` es otra forma más directa de contar dentro del group.

---

### $push

```js
db.estudiantes.aggregate([
  {
    $group: {
      _id: "$curso",
      alumnos: { $push: "$nombre" }
    }
  }
])
```

```js
db.estudiantes.aggregate([
  {
    $group: {
      _id: { $lt: ["$edad", 18] },
      estudiantes: {
        $push: { nombre: "$nombre", edad: "$edad" }
      }
    }
  }
])
```

- `$push` crea arrays dentro de cada grupo.
- Cada grupo mantiene su propio array de resultados.
- En el segundo ejemplo agrupa por condición (true/false).