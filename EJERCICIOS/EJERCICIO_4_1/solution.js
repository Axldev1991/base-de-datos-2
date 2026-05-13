// Ejercicio 4.1: Teorema de CAP y Modelado Médico
// Este es un ejercicio teórico. Escribí tus respuestas abajo en los comentarios o como strings.

/*
1. En un sistema de Historias Clínicas, ante una partición de red...
Respuesta: Priorizaría CONSISTENCIA (C). En medicina es mejor no ver el dato a ver un dato viejo o incorrecto. MongoDB es un sistema de tipo CP (Consistency & Partition Tolerance).

2. Si un Usuario tiene un máximo de 5 direcciones, ¿usarías Embedding o Linking?
Respuesta: EMBEDDING. Al ser una cantidad pequeña y fija, es más eficiente traer todo el usuario con sus direcciones en una sola consulta.

3. Si un Post puede tener millones de Likes, ¿usarías un Array dentro del Post o una referencia en el Like?
Respuesta: REFERENCIA (Linking). Un array de millones de elementos superaría el límite de 16MB de documento de MongoDB y degradaría la performance.
*/

print("Ejercicio Teórico 4.1: Consultar el archivo solution.js para ver las respuestas.");
