# Módulo: Diseño de Relaciones NoSQL (Clases Scudero)

En MongoDB, el diseño de la base de datos depende de **cómo se consultan los datos**. Aquí están los patrones extraídos de la cátedra:

---

## 🏗️ 1. Matriz de Documentos Incrustados (Embedding)
**Uso:** Cuando la información "pertenece" totalmente al documento principal.

| Ventajas | Contras |
| :--- | :--- |
| Toda la información en un solo documento (velocidad). | Tamaño inmanejable si el array crece mucho (límite 16MB). |
| No requiere Joins ($lookup). | Requiere muchas actualizaciones si los datos cambian. |
| Consistencia atómica garantizada. | Riesgo de inconsistencia en actualizaciones simultáneas. |

---

## 🔗 2. Matriz de Referencias (Linking)
**Uso:** El documento principal guarda un array de IDs que apuntan a otra colección.

| Ventajas | Contras |
| :--- | :--- |
| El tamaño del documento principal se mantiene bajo control. | Si el array crece (ej: millones de "Me gusta"), rompe el límite. |
| Recuperación rápida si ya tenés los IDs. | Requiere múltiples consultas o un $lookup. |

---

## 🛡️ 3. Referencia en el lado "Pertenece a" (Linking inverso)
**Uso:** El documento "hijo" guarda el ID del "padre". **Es el patrón más escalable para 1-a-Muchos (1:N) ilimitados.**

| Ventajas | Contras |
| :--- | :--- |
| El "Padre" no crece, no importa cuántos "Hijos" tenga. | Requiere un `COLLSCAN` si no hay índice en el campo del ID padre. |
| Ideal para comentarios de un post o transacciones de un usuario. | Datos obsoletos: si borrás el padre, tenés que limpiar los hijos manualmente. |

---

## 🤝 4. Colección Conectiva/Asociativa (Many-to-Many)
**Uso:** Una colección intermedia que solo guarda referencias (como una tabla intermedia en SQL).

| Ventajas | Contras |
| :--- | :--- |
| **Único diseño escalable para Muchos-a-Muchos ilimitados.** | Mayor complejidad y más operaciones de lectura/escritura. |
| Evita el crecimiento de arrays en los documentos principales. | Colección adicional que gestionar. |

---

## 💡 Tip del Arquitecto (Pregunta de Examen)
Si te preguntan **¿Cómo modelarías los Likes de un video de YouTube?**, la respuesta es **Referencia en el lado "Pertenece a"** o **Colección Conectiva**, porque un video puede tener millones de likes y un array dentro del documento del video explotaría.
