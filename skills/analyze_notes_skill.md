# Skill: Analyze Study Notes

## Descripción
Esta skill permite analizar notas de estudio almacenadas localmente y generar estadísticas sobre su contenido.

Se usa cuando el usuario quiere conocer cuántas palabras contienen sus notas y obtener un resumen general.

No debe usarse si los archivos no están en la carpeta `/data`.

---

## Inputs esperados

Carpeta local con archivos `.txt` dentro de `/data`.

Si no hay archivos, el agente debe informar que no existen notas.

---

## Procedimiento

1. Usar la tool `list-notes` para descubrir los archivos disponibles.
2. Para cada archivo encontrado:
   - usar la tool `read-note` para leer el contenido.
3. Usar la tool `count-words` para contar las palabras del contenido.
4. Guardar los resultados de cada archivo.
5. Generar un reporte final con estadísticas.

---

## Tools utilizadas

- list-notes
- read-note
- count-words

---

## Formato del output

El resultado debe ser un JSON con esta estructura:
{
"analysis": [
{
"file": "nombre_archivo",
"word_count": numero
}
],
"summary": {
"total_files": numero,
"total_words": numero
}
}

---

## Checklist de validación

El resultado se considera correcto si:

- se listaron los archivos correctamente
- cada archivo fue leído
- las palabras fueron contadas
- se generó un resumen total
- el resultado final está en formato JSON