# Ejercicio 2.4: Joins entre Colecciones ($lookup)

## Escenario
Simulamos un JOIN de SQL entre dos colecciones relacionadas por una clave foránea.

## Consigna
1. Buscar el nombre de los empleados que pertenecen al **Departamento 1**.
2. Los resultados deben estar ordenados por nombre.
3. Se debe usar `$lookup` para unir `departamentos` con `empleados`.
4. Tip: Usar `$match` al principio para filtrar el departamento y optimizar la consulta.
