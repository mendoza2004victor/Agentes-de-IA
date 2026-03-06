const fetch = require("node-fetch");

const SERVER = "http://localhost:3000";

async function listNotes() {
    const res = await fetch(`${SERVER}/tools/list-notes`);
    return res.json();
}

async function readNote(file) {
    const res = await fetch(`${SERVER}/tools/read-note?file=${file}`);
    return res.json();
}

async function countWords(text) {
    const res = await fetch(`${SERVER}/tools/count-words`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
    });

    return res.json();
}

async function runAgent() {

    console.log("Agent started...\n");

    const notes = await listNotes();

    if (!notes.files || notes.files.length === 0) {
        console.log("No notes found.");
        return;
    }

    let analysis = [];
    let totalWords = 0;

    for (const file of notes.files) {

        const note = await readNote(file);

        const stats = await countWords(note.content);

        analysis.push({
            file: file,
            word_count: stats.words
        });

        totalWords += stats.words;
    }

    const report = {
        analysis: analysis,
        summary: {
            total_files: analysis.length,
            total_words: totalWords
        }
    };

    console.log("\nFinal Report:");
    console.log(JSON.stringify(report, null, 2));

}

runAgent();