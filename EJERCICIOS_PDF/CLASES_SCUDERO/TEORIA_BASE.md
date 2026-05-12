# Módulo: Introducción a NoSQL y Estructura JSON

Conceptos fundamentales para entender el ecosistema NoSQL.

---

## 🏗️ 1. Estructura de Datos JSON
MongoDB guarda datos en **BSON** (Binary JSON), pero nosotros trabajamos en JSON. Sus 3 pilares son:

1. **Clave-Valor:** `{"clave": "valor"}`
2. **Matrices (Arrays):** Colecciones ordenadas de valores `{"frutas": ["manzana", "pera"]}`.
3. **Objetos (Anidados):** Documentos dentro de documentos `{"direccion": {"calle": "Falsa 123", "CP": 1425}}`.

---

## 🗄️ 2. Tipos de Bases de Datos NoSQL
La cátedra clasifica las NoSQL en 7 familias:

1. **Documentales (MongoDB, CouchDB):** Guardan documentos JSON/BSON. Flexibles y escalables.
2. **Clave-Valor (Redis, DynamoDB):** Como una tabla hash gigante. Muy rápidas.
3. **Columnas (Cassandra):** Organizan datos en familias de columnas. Ideales para analítica masiva.
4. **Grafos (Neo4j):** Nodos y bordes. Perfectas para redes sociales o recomendaciones.
5. **Series Temporales (InfluxDB):** Optimizadas para datos ordenados por tiempo (sensores, logs).
6. **Objetos (Blobs):** Para archivos grandes, videos o imágenes.
7. **Índice Externo (ElasticSearch):** Para búsquedas rápidas en grandes volúmenes de texto.

---

## ⚖️ SQL vs NoSQL (Resumen Rápido)
| Característica | SQL (Relacional) | NoSQL (Documental) |
| :--- | :--- | :--- |
| **Esquema** | Rígido (Tablas) | Flexible (Documentos) |
| **Relaciones** | JOINs complejos | Embebido / Referencia |
| **Escalabilidad** | Vertical (Más RAM/CPU) | Horizontal (Más Servidores) |
| **Transacciones** | ACID nativo | Atómica a nivel documento |
