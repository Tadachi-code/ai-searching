const { GoogleGenAI } = require("@google/genai");

class GeminiClient {
    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("GEMINI_API_KEYが設定されていません。");
        }

        this.model = process.env.GEMINI_MODEL_NAME || "gemini-2.5-flash";

        this.client = new GoogleGenAI({
            apiKey
        });
    }

    async generateText(prompt) {
        if (typeof prompt !== "string" || prompt.trim().length === 0) {
            throw new Error("プロンプトを入力してください。");
        }

        const response = await this.client.models.generateContent({
            model: this.model,
            contents: prompt
        });

        if (!response.text) {
            throw new Error("Geminiから有効な応答がありませんでした。");
        }

        return response.text;
    }
}

module.exports = GeminiClient;