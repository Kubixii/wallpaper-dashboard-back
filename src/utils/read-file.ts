import fs from "fs";

export async function readJSONFile(filename) {
  try {
    const data = await fs.readFileSync(filename, "utf8", () => {});
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}: ${error}`);
    return [];
  }
}
