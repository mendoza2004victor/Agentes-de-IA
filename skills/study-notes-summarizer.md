# Skill: Study Notes Analyzer

## Descripción
Esta skill analiza notas de estudio almacenadas en la carpeta /data
y genera un reporte con estadísticas básicas.

Usar cuando:
- Existan múltiples notas de texto
- Se quiera analizar contenido de estudio

No usar cuando:
- No existan archivos de notas
- Los archivos no sean texto

---

## Inputs esperados

- Carpeta con notas en formato .txt

Si faltan datos:
- Verificar que existan archivos en /data

---

## Tools MCP usadas

1. list-notes
   Lista los archivos disponibles.

2. read-note
   Lee el contenido de una nota.

3. count-words
   Cuenta la cantidad de palabras.

---

## Procedimiento

1. Invocar tool **list-notes** para descubrir archivos.
2. Para cada archivo encontrado:
   - usar **read-note** para obtener contenido.
3. Enviar el contenido a **count-words**.
4. Guardar resultado en un reporte.
5. Mostrar reporte final.

---

## Formato de salida

El resultado debe tener esta estructura:

{
  "analysis": [
    {
      "file": "nombre_archivo",
      "word_count": numero
    }
  ]
}

---

## Checklist de validación

✔ El agente descubrió archivos  
✔ Se leyó el contenido de cada archivo  
✔ Se ejecutó la tool count-words  
✔ Se generó un reporte final  
✔ La salida tiene estructura JSON