
const ExcelJS = require("exceljs");
const fs = require("node:fs/promises");
const path = require("node:path");

class ExcelExporter {

    async export(schemaPath, data, outputPath) {

        // import schema
        const schemaContent = await fs.readFile(
            schemaPath,
            "utf8"
        );

        const schema = JSON.parse(schemaContent);

        // get properties from schema
        const properties = schema.properties;

        if (!properties || typeof properties !== "object") {
            throw new Error("スキーマにpropertiesがありません。");
        }

        // Excelブック作成
        const workbook = new ExcelJS.Workbook();

        const worksheet = workbook.addWorksheet(
            schema.title || "調査結果"
        );

        // generate columns based on schema properties
        worksheet.columns = Object.entries(properties).map(
            ([key, definition]) => ({
                header: definition.title || key,
                key,
                width: Math.max(
                    15,
                    Math.min(
                        40,
                        (definition.title || key).length * 2 + 5
                    )
                )
            })
        );

        // add data rows
        for (const record of data) {
            const row = {};

            for (const key of Object.keys(properties)) {
                const value = record[key];

                row[key] = value ?? "";
            }

            worksheet.addRow(row);
        }

        // format header row
        const header = worksheet.getRow(1);

        header.font = {
            bold: true
        };

        header.alignment = {
            vertical: "middle",
            horizontal: "center"
        };

        worksheet.views = [
            { state: "frozen", ySplit: 1 }
        ];

        // output directory creation
        await fs.mkdir(path.dirname(outputPath), {
            recursive: true
        });

        await workbook.xlsx.writeFile(outputPath);

        return outputPath;
    }
}

module.exports = ExcelExporter;
