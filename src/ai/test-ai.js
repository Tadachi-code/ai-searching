require("dotenv").config();

const GeminiClient = require("./geminiClient");

async function main() {
    try {
        const ai = new GeminiClient();

        const result = await ai.generateText(
            `以下の企業について情報を整理してください。
            企業名: GMOインターネット株式会社
            1. 企業概要
            2. 主な事業内容
            3. 所在地
            4: 公式ウェブサイトのURL
            
            次のJSON形式で回答してください。
            {
            "companyName": "GMOインターネットグループ株式会社",
            "address": "東京都渋谷区桜丘町26-1 セルリアンタワー",
            "business": "インターネットインフラ事業など",
            "URL": "https://www.gmo.jp/",
            "sourceUrl": "情報を確認したページのURL",
            "verifiedAt": "2026-11-28",
            "confidence": "high"
            }`
        );

        console.log("Geminiからの回答：");
        console.log(result);

    } catch (error) {
        console.error("エラーが発生しました：", error.message);
        process.exitCode = 1;
    }
}

main();