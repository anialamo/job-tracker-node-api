//commonjs: const fs = require("fs");
import fs from "fs";
import path from "path";

//module: only, don't use directly __dirname
const __dirname = path.resolve();
const filePath = path.join(__dirname, "data.json");

const newData = {
    "applications": [
        {
            "id": 1,
            "company": "Google",
            "role": "SWE",
            "status": "applied",
            "appliedDate": "2026-06-01"
        },
        {
            "id": 2,
            "company": "Google",
            "role": "Frontend engineer",
            "status": "interview",
            "appliedDate": "2026-06-05"
        }
    ]
};

// Async write file
fs.writeFile(filePath, JSON.stringify(newData, null, 2), (err) => {
    if (err) throw err;
    console.log("Async write complete");

});