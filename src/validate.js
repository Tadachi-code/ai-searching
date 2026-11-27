
const fs = require("node:fs/promises");
const path = require("node:path");
const Ajv = require("ajv");
const addFormats = require("ajv-formats");

// JSON imoirting
async function loadJson(filePath) {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
}

// verify data against schema
async function validateData(schemaPath, dataPath) {
    const schema = await loadJson(path.resolve(schemaPath));
    const records = await loadJson(path.resolve(dataPath));

    if (!Array.isArray(records)) {
        throw new Error("データは配列である必要があります。");
    }

    const ajv = new Ajv({
        allErrors: true,
        strict: true
    });

    addFormats(ajv);

    const validate = ajv.compile(schema);

    let hasError = false;

    records.forEach((record, index) => {
        const isValid = validate(record);

        if (!isValid) {
            hasError = true;

            console.error(`\nデータ ${index + 1} 件目にエラーがあります。`);

            for (const error of validate.errors ?? []) {
                console.error(
                    `${error.instancePath || "/"}: ${error.message}`
                );
            }
        }
    });

    if (hasError) {
        throw new Error("データ検証に失敗しました。");
    }

    console.log(`${records.length} 件のデータを検証しました。`);
    console.log("すべてのデータが定義に適合しています。");
}

// treat command line arguments and run validation
async function main() {
    const schemaPath = process.argv[2];
    const dataPath = process.argv[3];

    if (!schemaPath || !dataPath) {
        throw new Error(
            "使用方法: node src/validate.js <schema.json> <data.json>"
        );
    }

    await validateData(schemaPath, dataPath);
}

main().catch(error => {
    console.error("処理エラー:", error.message);
    process.exitCode = 1;
});
