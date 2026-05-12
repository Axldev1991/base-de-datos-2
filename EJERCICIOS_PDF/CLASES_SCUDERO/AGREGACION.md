# Módulo: Framework de Agregación (Clases Scudero)

Este archivo contiene los casos prácticos extraídos de las diapositivas de la materia. El Framework de Agregación funciona como una **tubería (pipeline)** donde cada etapa transforma los datos para la siguiente.

---

## 🏗️ Caso 1: Proyección, Ordenamiento y Límites
**Concepto:** Limitar qué campos vemos y cuántos resultados obtenemos.

### Setup de Datos
```js
db.estudiantes.insertMany([
  { nombre: 'Juan', edad: 20, programa: 'Sistemas' },
  { nombre: 'Ana', edad: 18, programa: 'Sistemas' },
  { nombre: 'Pedro', edad: 22, programa: 'Industrial' },
  { nombre: 'Maria', edad: 19, programa: 'Sistemas' }
])
```

### 📝 Consigna
Obtener el nombre y la edad de los 3 estudiantes más jóvenes, sin mostrar el `_id`.

### ✍️ Tu Solución:
```js
// Tip: Usá $project, $sort (edad: 1) y $limit
```

---

## 📊 Caso 2: Agrupamiento ($group)
**Concepto:** El corazón de la estadística. Requiere un `_id` obligatorio para agrupar.

### 📝 Consignas
1. **Contador:** Contar cuántos estudiantes hay por cada `programa`.
2. **Lógica Condicional:** Agrupar estudiantes en dos grupos: menores de 18 años y mayores/iguales, guardando sus edades en un array.

### ✍️ Tu Solución:
```js
// Tip 1: { $group: { _id: '$programa', total: { $sum: 1 } } }
// Tip 2: Usá $lt para la condición en el _id y $push para el array
```

---

## 🌪️ Caso 3: Descomposición de Arrays ($unwind)
**Concepto:** Cuando un documento tiene un array, `$unwind` "explota" el documento en varios, uno por cada elemento del array.

### Setup de Datos
```js
db.universities.insertOne({
  name: 'USAL',
  students: [
    { name: 'Pepe', number: 10, year: 2023 },
    { name: 'Lola', number: 15, year: 2023 }
  ]
})
```

### 📝 Consigna
Mostrar el `year` y `number` de los estudiantes de la 'USAL', ordenados por `number` de forma descendente.

### ✍️ Tu Solución:
```js
// Tip: Primero $match la universidad, luego $unwind '$students'
```

---

## 🔗 Caso 4: Joins entre Colecciones ($lookup)
**Concepto:** Es el equivalente al `JOIN` de SQL. Une dos colecciones usando una clave local y una foránea.

### 📝 Consigna (Clásico de Examen)
Dados dos colecciones `departamentos` (con `_id`) y `empleados` (con `idDepto`), buscar el nombre de los empleados que pertenecen al Departamento 1, ordenados por nombre.

### ✍️ Tu Solución:
```js
db.departamentos.aggregate([
  { $match: { _id: 1 } },
  { $lookup: {
      from: 'empleados',
      localField: '_id',
      foreignField: 'idDepto',
      as: 'info_empleados'
  }},
  // ¿Qué sigue para limpiar el array?
])
```
