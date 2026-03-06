const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const DATA_FOLDER = path.join(__dirname, "../data");

// TOOL 1
// listar archivos de notas
app.get("/tools/list-notes", (req, res) => {
    try {
        const files = fs.readdirSync(DATA_FOLDER);
        res.json({
            tool: "list-notes",
            files: files
        });
    } catch (error) {
        res.status(500).json({ error: "Error reading notes folder" });
    }
});

// TOOL 2
// leer una nota
app.get("/tools/read-note", (req, res) => {
    const { file } = req.query;

    if (!file) {
        return res.status(400).json({ error: "File name required" });
    }

    try {
        const filePath = path.join(DATA_FOLDER, file);
        const content = fs.readFileSync(filePath, "utf-8");

        res.json({
            tool: "read-note",
            file: file,
            content: content
        });

    } catch (error) {
        res.status(500).json({ error: "Error reading file" });
    }
});

// TOOL 3
// contar palabras
app.post("/tools/count-words", (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text required" });
    }

    const words = text.split(/\s+/).length;

    res.json({
        tool: "count-words",
        words: words
    });
});

app.get("/list-notes", (req, res) => {
 const fs = require("fs")
 const path = require("path")

 const notesDir = path.join(__dirname, "../data")
 const files = fs.readdirSync(notesDir)

 res.json({ files })
})

app.listen(3000, () => {
    console.log("MCP Server running on http://localhost:3000");
});