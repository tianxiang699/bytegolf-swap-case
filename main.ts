import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [file] = readdirSync(input);
const data = readFileSync(input + "/" + file);
const result = data.map((byte) => byte ^ ((byte | 32) % 97 < 26) << 5);
writeFileSync(output + "/" + file.replace(/(.)\.[^.]*$|$/, "$1.out"), result);
