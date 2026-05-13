# Ejercicio 3.1: Índices y Plan de Ejecución

**Escenario:** Las búsquedas por `dni` en la colección `usuarios` están tardando demasiado (COLLSCAN).

**Consigna:**
1. Creá un índice ascendente para el campo `dni`.
2. Hacé que el índice sea **único** para evitar duplicados.
3. Usá `.explain("executionStats")` para verificar que ahora se usa un `IXSCAN`.
