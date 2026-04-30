import fs from 'fs/promises';

const filePath = "./hello.txt";

async function run() {
    try {
        // Write file (async)
        await fs.writeFile(filePath, "Hello, Node.js beginner!");

        // Read file (async)
        const content = await fs.readFile(filePath, "utf8");

        console.log("File content:", content);
    } catch (err) {
        console.error("Error:", err);
    }
}

run();