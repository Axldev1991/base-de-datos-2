# Ejercicio 2.3: Descomposición de Arrays ($unwind)

## Escenario
Trabajamos con una colección de universidades que tienen un array de estudiantes embebido.

## Consigna
1. Mostrar el `year` y `number` de los estudiantes de la 'USAL'.
2. Los resultados deben estar ordenados por `number` de forma descendente.
3. Se debe usar `$match` para filtrar la universidad y `$unwind` para "explotar" el array de estudiantes.
