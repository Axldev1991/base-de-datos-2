# Spec: Extracción de Ejercicios BD2

## Objetivo
Estandarizar la extracción de contenido práctico desde los PDFs de la materia hacia archivos Markdown accionables.

## Estructura del Archivo de Ejercicio
Cada archivo `.md` en la carpeta `EJERCICIOS_PDF/` debe contener:

1. **Header**: Título del ejercicio y origen (PDF y Página).
2. **Setup**: Bloque de código JS para `mongosh` con los inserts de prueba.
3. **Consignas**: Lista numerada de tareas.
4. **Knowledge Tip**: Explicación breve del concepto evaluado (ej: "Uso de $lookup para JOINS").
5. **Workspace**: Sección `### ✍️ Tu Solución` para práctica del alumno.

## Organización de Carpetas
- `EJERCICIOS_PDF/GUIA_OFICIAL/`: Ejercicios del archivo 1.
- `EJERCICIOS_PDF/CLASES_SCUDERO/`: Casos prácticos de las diapositivas.
- `EJERCICIOS_PDF/TRABAJOS_FINALES/`: Consignas de proyectos o TPs.

## Calidad de Extracción
- Mantener la literalidad de los enunciados de la cátedra.
- Corregir errores tipográficos obvios que puedan romper la sintaxis de los comandos JS.
