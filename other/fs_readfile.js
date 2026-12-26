//commonjs: const fs = require("fs");
import fs from "fs";
import path from "path";

//module: only, don't use directly __dirname
const __dirname = path.resolve();
const filePath = path.join(__dirname, "data.json");

// Sync (simple, blocks the thread)
const data = fs.readFileSync(filePath, "utf-8");
//console.log(data);

// Async (preferred in real apps)
const data2 = fs.readFile(filePath, "utf-8", (err,data) => {
    if (err) throw err;
    console.log(JSON.parse(data));
});