# Módulo 1: Fundamentos de Bases de Datos NoSQL y JSON
**Cátedra:** Ing. Yanina Scudero - Base de Datos II (UTN Avellaneda)

---

## 1. El Cambio de Paradigma: Del Mundo Relacional al NoSQL

### Contexto Histórico y Necesidad
Durante décadas, las bases de datos relacionales (RDBMS) fueron el estándar. Sin embargo, el auge de la Web 2.0 y el Big Data introdujo desafíos que el modelo relacional no podía resolver eficientemente:
- **Volumen:** Terabytes o Petabytes de datos generados por segundo.
- **Variedad:** Datos no estructurados (redes sociales, sensores, logs).
- **Velocidad:** Necesidad de respuesta en milisegundos con miles de usuarios concurrentes.

### Comparativa Técnica: SQL vs. NoSQL

| Característica | SQL (Relacional) | NoSQL (No Relacional) |
| :--- | :--- | :--- |
| **Esquema** | Rígido (Definido antes de insertar) | Flexible (Dinámico / Schemaless) |
| **Escalabilidad** | Vertical (Scale-up: Mejor Hardware) | Horizontal (Scale-out: Más servidores) |
| **Relaciones** | Joins complejos y normalización | Desnormalización e incrustación (Embedding) |
| **Transacciones** | ACID (Enfoque en Consistencia) | BASE (Enfoque en Disponibilidad) |

---

## 2. Los Pilares Teóricos de NoSQL

### Teorema de CAP (Eric Brewer)
Este teorema es fundamental para entender por qué existen tantos tipos de NoSQL. Establece que en un sistema distribuido es imposible garantizar simultáneamente las tres propiedades:

1.  **Consistencia (Consistency):** Todos los nodos ven los mismos datos al mismo tiempo.
2.  **Disponibilidad (Availability):** El sistema siempre responde a las peticiones (aunque no garantice que sea la versión más reciente).
3.  **Tolerancia al Particionamiento (Partition Tolerance):** El sistema sigue funcionando a pesar de fallos en la comunicación entre nodos.

> [!IMPORTANT]
> En la práctica, ante una partición de red, debemos elegir entre **Consistencia** (detener el sistema hasta que se sincronice) o **Disponibilidad** (seguir respondiendo aunque con datos viejos).

### Propiedades ACID vs. BASE
- **ACID (SQL):** Atomicidad, Consistencia, Aislamiento (Isolation), Durabilidad. Ideal para sistemas financieros.
- **BASE (NoSQL):**
    - **B**asically **A**vailable (Básicamente disponible).
    - **S**oft State (Estado blando/variable).
    - **E**ventual Consistency (Consistencia eventual). El sistema se sincronizará "eventualmente".

---

## 3. Clasificación Profunda de Almacenes NoSQL

### 1. Orientadas a Documentos (Document Stores)
Almacenan datos en documentos (JSON, BSON, XML). Son las más versátiles.
- **Unidad mínima:** Documento (sustituye a la "fila").
- **Colección:** Conjunto de documentos (sustituye a la "tabla").
- **Ejemplos:** MongoDB, CouchDB.
- **Uso:** Gestión de contenido, perfiles de usuario, catálogos.

### 2. Clave-Valor (Key-Value Stores)
Similares a un diccionario o tabla hash.
- **Estructura:** Una clave única asociada a un valor opaco.
- **Velocidad:** Extremadamente rápidas para lecturas/escrituras simples.
- **Ejemplos:** Redis, Riak, DynamoDB.
- **Uso:** Caché de sesiones, carritos de compra.

### 3. Orientadas a Columnas (Column-Family Stores)
En lugar de almacenar filas, almacenan columnas de datos juntas.
- **Concepto:** Familias de columnas. Permiten agrupar datos relacionados que se consultan juntos.
- **Ejemplos:** Apache Cassandra, HBase.
- **Uso:** Análisis de Big Data, logs históricos, telemetría.

### 4. Orientadas a Grafos (Graph Databases)
Focadas en las relaciones.
- **Estructura:** Nodos (entidades) y Bordes/Arcos (relaciones con propiedades).
- **Consultas:** Recorridos de red (Traversal).
- **Ejemplos:** Neo4j, JanusGraph.
- **Uso:** Redes sociales, recomendadores, detección de fraude.

### 5. Almacenes de Series Temporales (Time-Series)
- **Estructura:** Optimizadas para medir cambios a lo largo del tiempo.
- **Uso:** monitoreo de servidores (IoT), trading financiero.

---

## 4. JSON y BSON: El lenguaje de los datos

### Estructura de documentos JSON
JSON (JavaScript Object Notation) es un formato de texto ligero. MongoDB utiliza **BSON** (Binary JSON) que añade soporte para tipos de datos como fechas y binarios.

#### Tipos de Datos (BSON/JSON):
1.  **String:** `"cadena de texto"`
2.  **Number:** Enteros o decimales (Double, Int32, Int64).
3.  **Boolean:** `true` o `false`.
4.  **Date:** Fecha y hora (ISO format).
5.  **Null:** Representa un valor nulo.
6.  **Array:** Lista ordenada `[1, 2, "texto"]`.
7.  **Object:** Pares anidados `{"direccion": {"calle": "Mitre", "altura": 750}}`.

### Operaciones CRUD (Conceptos)
- **Create:** `insert()` - Inserta un documento con un `_id` único (Primary Key).
- **Read:** `find()` - Consulta documentos mediante filtros.
- **Update:** `update()` - Modifica valores de forma flexible (parcial o total).
- **Delete:** `remove()` / `delete()` - Elimina documentos de una colección.

---

## 5. Conceptos Avanzados para Examen

### Persistencia Políglota (Polyglot Persistence)
Es el concepto de utilizar diferentes tecnologías de base de datos para diferentes necesidades dentro de una misma aplicación. No hay una "bala de plata".

### Escalabilidad Horizontal vs Vertical
- **Vertical (Upgrade):** Comprar un servidor más potente. Límite físico y costo exponencial.
- **Horizontal (Sharding):** Dividir los datos en múltiples servidores económicos. Permite crecimiento casi infinito.

---

## 6. Guía de Ejercicios: Módulo 1 (Profundización)

**Ejercicio 1 (Modelado y Sintaxis):**
Diseñá un JSON de un `articulo` de ferretería. Debe tener campos que demuestren el uso de:
- Un array de proveedores.
- Un objeto anidado para "especificaciones_tecnicas" (ej: potencia, material).
- Un campo booleano "en_oferta".
*Asegurate de que sea sintácticamente perfecto.*

**Ejercicio 2 (Teorema de CAP):**
Si estás diseñando el sistema de **Cajeros Automáticos** de un banco, y hay un fallo de red que impide a dos nodos comunicarse:
- ¿Qué elegirías: Consistencia o Disponibilidad?
- Justificá tu respuesta basándote en el Teorema de CAP.

**Ejercicio 3 (Clasificación):**
Para los siguientes escenarios, indicá qué tipo de base de datos NoSQL elegirías y por qué:
1. Una aplicación que debe encontrar la relación de "amigo de un amigo" en milisegundos.
2. Un sistema que guarda trillones de registros de temperatura de sensores de clima.
3. El sistema de manejo de sesiones (tokens) de una web con millones de usuarios.
