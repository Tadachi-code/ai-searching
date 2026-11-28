# 概要
AIの調査支援から不労所得　が理想

## AIについて
無料枠があるGeminiのAPIを使う

## 構造
```
ai-research-tool/
├── schemas/
│   └── company.schema.json
│
├── src/
│   ├── ai/
│   │   ├── geminiClient.js
│   │   └── test-ai.js
│   │
│   ├── exporters/
│   │   └── excelExporter.js
│   │
│   └── validate.js
│
├── output/
├── .env.example *見るな！
├── .gitignore
├── package.json
└── README.md
```

## ロードマッ
- [x] Gemini APIの接続
- [x] スキーマで構造の定義を定義
- [x] Excelへの出力
- [ ] Geminiからのデータのファクトチェック構造
- [ ] 他サービスへの転用

## Setup
- Node.js 22.x
- npm
```powershell
npm ci
```
を忘れないで
