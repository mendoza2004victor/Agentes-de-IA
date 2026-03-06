# MCP Agent - Notes Analyzer

## Descripción

Este proyecto implementa un agente de inteligencia artificial que utiliza un servidor MCP para analizar notas de estudio almacenadas localmente.

El agente puede:

- descubrir archivos de notas
- leer su contenido
- contar palabras
- generar un reporte con estadísticas

Todo el sistema funciona **100% en local**.

---

## Estructura del proyecto
project/
mcp-server/ → servidor MCP con tools
agent/ → agente que usa las tools
skills/ → definición de skills
data/ → archivos de notas
README.md

---

## Tools MCP implementadas

1. list-notes  
Lista los archivos de notas disponibles.

2. read-note  
Lee el contenido de una nota.

3. count-words  
Cuenta el número de palabras de un texto.

---

## Cómo ejecutar el proyecto

### 1 Instalar dependencias
npm install express node-fetch

Servidor disponible en:
http://localhost:3000

---

### 3 Ejecutar el agente

En otra terminal:
node agent/agent.js

---

## Resultado esperado

El agente genera un reporte JSON con estadísticas de las notas.

Ejemplo:
{
"analysis":[
{"file":"notes1.txt","word_count":20}
],
"summary":{
"total_files":1,
"total_words":20
}
}

---

## Caso de uso

Analizar automáticamente notas de estudio para obtener estadísticas rápidas sin revisarlas manualmente.

---

## Validación

El sistema es correcto si:

- el servidor lista las tools
- el agente invoca las tools
- el resultado final se genera correctamente

## Evidencias

### MCP Server corriendo
![Server](screenshost/server-running.png)

### Tools funcionando
![Tools](screenshost/tools-working.png)

### Agente Resultado final
![Agent](screenshost/agent-result.png)
