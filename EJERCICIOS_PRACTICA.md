# 📝 Ejercicios de Práctica - Base de Datos II

Este archivo servirá para practicar la sintaxis y conceptos de MongoDB de cara al examen.

---

## 🛠️ Ejercicio 1: Modelado de Documentos (JSON/BSON)

**Escenario:** Estamos trabajando en el sistema de stock de una ferretería industrial. Necesitamos registrar un nuevo producto en la colección `articulos`.

**Consigna:** Escribí el comando `db.articulos.insertOne()` para un producto a tu elección (ejemplo: Amoladora, Taladro, Set de destornilladores) que cumpla con los siguientes requisitos técnicos:

1.  **_id**: Debe ser un número entero manual (no dejes que Mongo lo genere).
2.  **nombre**: String.
3.  **proveedores**: Un **Array** con al menos 3 nombres de empresas.
4.  **especificaciones**: Un **Objeto anidado** que contenga al menos dos campos (ej: `potencia`, `peso`, `material`).
5.  **precio**: Un valor **numérico** decimal.
6.  **en_oferta**: Un valor **booleano**.
7.  **stock**: Un número entero.

---

### ✍️ Tu Resolución Aquí:

```js
// Escribí tu código abajo:
db.articulos.insertOne(
    {
    _id:1,
    nombre: "amoladora",
    proveedores: ["Makita", "Bosch", "Black & Decker"],
    especificaciones: {
        potencia: ["500 w", "1000 w"],
        material: ["plástico", "metal"],
    },
    precio: 5000,
    en_oferta: false,
    stock: 50
    }
)
  

```

---

## 🌐 Ejercicio 2: El Dilema de la Red (Teorema de CAP)

**Escenario:** Estás diseñando la base de datos distribuida para una red de **Hospitales de Alta Complejidad**. El sistema guarda la **Historia Clínica** de los pacientes (alergias, cirugías previas, medicación actual).

De repente, hay un corte de fibra óptica y los servidores del **Hospital A** no pueden comunicarse con los servidores del **Hospital B**.

**Pregunta:**
Según el Teorema de CAP (Consistencia, Disponibilidad, Tolerancia al Particionamiento):

1.  ¿Qué propiedad (C o A) priorizarías en este sistema médico y por qué?

2.  ¿Qué riesgo correría el paciente si eligieras la propiedad contraria?


---

### ✍️ Tu Respuesta Aquí:
Elegiría la propiedad de Disponibilidad así el hospital siempre tiene acceso al historial del paciente
El riesgo sería que el sistema no puedo brindar la información del historial del paciente en el momento que se lo necesita

---

### 🛡️ Feedback del Arquitecto (Corrección):
*   **Punto 1:** ¡Correcto! En sistemas críticos de vida, se suele elegir **AP** (Disponibilidad) porque es mejor información parcial que nada de información.
*   **Punto 2 (Ajuste):** El riesgo de elegir **Disponibilidad (A)** es la **Inconsistencia**. Es decir, podrías estar leyendo datos "viejos" (stale data). El riesgo de no poder brindar información es el de la **Consistencia (C)**, ya que ante un fallo el sistema se apaga.

---

---

## 💊 Ejercicio 3: Introducción a Updates

**Consigna Simplificada:**

1.  **Cambiar el precio:** Escribí un `updateMany` para que todos los medicamentos de **"Roche"** pasen a costar **100** pesos (valor fijo).
    *   *Ayuda:* Usá `{ $set: { precio: 100 } }`.
2.  **Cambiar nombre y stock:** Escribí un `updateOne` para el medicamento con `_id: 3`. Queremos:
    *   Cambiar su `nombre` a **"Amoxidal 1g"** (Usá `$set`).
    *   Sumarle **10** al `stock` actual (Usá el operador `$inc`).

---

### ✍️ Tu Resolución Aquí:

```js
// 1. UpdateMany (Precio a 100 para Roche):
db.medicamentos.updateMany(
    {laboratorio: "Roche"},
    {$set: {precio: 100}}
    )


// 2. UpdateOne (Cambio nombre y aumento stock):
db.medicamentos.updateOne(
    {_id: 3},
    {
     $set: {nombre: "amoxidal 1g"},
     $inc: {stock: 10}
    }
)
```

---

## 📊 Ejercicio 4: Framework de Agregación (Pipeline)

**Escenario:** El jefe de farmacia quiere un reporte por laboratorio.

**Consigna:** Escribí una consulta usando `db.medicamentos.aggregate([])` que realice los siguientes pasos:

1.  **Filtrar ($match):** Solo queremos los medicamentos que tengan un `precio` mayor a **2**.
2.  **Agrupar ($group):** Agrupar por el campo `laboratorio`.
3.  **Calcular:**
    *   Contar cuántos medicamentos hay por laboratorio (usá `$sum: 1`).
    *   Sumar el `stock` total de ese laboratorio (usá `$sum: "$stock"`).

---

### ✍️ Tu Resolución Aquí:

```js
db.medicamentos.aggregate([
    // Etapa 1: Filtrar (match) precio > 2
    {
        $match:{
            precio: {$gt: 2}
        }
    },

    // Etapa 2: Agrupar (group) por laboratorio y hacer cuentas
    {
        $group: {
            _id: "$laboratorio",
            cantidad: {$sum: 1},
            stockTotal: {$sum: "$stock"}
        }
    }
])
```
---

## 🏗️ Ejercicio 5: Modelado y Relaciones (Embedding vs Linking)

**Escenario:** Tenés que decidir cómo estructurar los datos para una nueva plataforma de E-commerce.

**Consigna:** Para los siguientes dos casos, indicá qué estrategia usarías (**Incrustación** o **Referencia**) y por qué.

1.  **Usuario y Direcciones:** Cada usuario tiene una lista de direcciones de envío (calle, altura, ciudad). Un usuario rara vez tiene más de 5 direcciones.
    *   **Estrategia:** 
    *   **¿Por qué?:**

2.  **Producto y Calificaciones (Reviews):** Un producto popular puede recibir miles de comentarios y puntajes a lo largo de los años.
    *   **Estrategia:** 
    *   **¿Por qué?:**

---

### ✍️ Tu Respuesta Aquí:
Para el caso de usuario y direcciones, relacionaría los datos con el método de Embedding, ya que no ocuparían demasiado espacio esos tipos de datos, y limitamos la cantidad máxima de direcciones a almacenar a 5.

Para el caso del producto y calificaciones, por el contrario relacionariamos los documentos con el método Linking, ya que ahora si es posible que las calificaciones crezcan en tamaño.

---

### 🛡️ Feedback del Arquitecto (Corrección):
*   **Caso 1 (Embedding):** ¡Excelente! El concepto clave acá es el **Crecimiento Acotado**. Como sabemos que no va a crecer descontroladamente, ganamos velocidad de lectura al tener todo en un solo documento.
*   **Caso 2 (Linking):** ¡Exacto! Si usáramos embedding acá, tarde o temprano chocaríamos con el límite de **16MB** de BSON. Al usar Linking, cada review es un documento independiente y el producto solo guarda una referencia (o nada, y las reviews guardan el `producto_id`).


---

## ⚡ Ejercicio 6: Optimización e Índices

**Escenario:** Tu aplicación está lenta. Tenés una colección de 10 millones de `usuarios` y las búsquedas por `dni` tardan 5 segundos.

**Consigna:** 

1.  **Analizar:** ¿Qué método le agregarías al final de la consulta `.find({ dni: 12345678 })` para ver el "plan de ejecución" y saber cuántos documentos analizó MongoDB?
2.  **Solucionar:** Escribí el comando para crear un **índice** en el campo `dni` de la colección `usuarios`.
3.  **Teoría:** ¿Qué es un "Collection Scan" (COLLSCAN) y por qué queremos evitarlo en tablas grandes?

---

### ✍️ Tu Respuesta Aquí:3
db.usuarios.find().explain("executionStats")

db.usuarios.createIndex(
    {
        dni: 1
    }
)

3: El collscan es una escaneo en donde busca y lee cada uno de los documentos
