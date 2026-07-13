# SalesPilot AI

## 專案網址

https://github.com/chiayin0222-spec/salespilot-ai

## Demo 網址

- 線上 Demo：[https://salespilot-ai.onrender.com/demo-salespilot-8x3k9m/](https://salespilot-ai.onrender.com/demo-salespilot-8x3k9m/)
- 本機開發：`http://127.0.0.1:8000/demo-salespilot-8x3k9m/`

SalesPilot AI 是一套以銷售日常營運為核心的管理系統，整合客戶、商機、拜訪、產品庫存、出貨、發票與收款資料，並提供儀表板、拜訪提醒、簡易路線規劃與 AI 建議展示。

## 目前功能

- 銷售儀表板：彙整拜訪、商機、出貨、應收款、收款與低庫存資訊。
- 客戶管理：客戶 360、客戶基本資料與拜訪追蹤。
- 銷售流程：管理商機、出貨單與出貨明細。
- 財務管理：管理發票／應收帳款及收款紀錄。
- 產品與庫存：檢視產品、可用庫存與低庫存狀態。
- 產業新聞：建立與瀏覽產業新聞資料。
- 角色介面：提供業務人員、業務主管與系統管理員的前端操作情境。

## 技術架構

| 層級 | 使用技術 |
| --- | --- |
| 後端 | Python、FastAPI、SQLAlchemy |
| 前端 | HTML、CSS、JavaScript |
| 資料庫 | SQLite |
| API 文件 | FastAPI Swagger UI |

## 專案結構

```text
salespilot-ai/
├── backend/                 # FastAPI 應用程式與資料庫初始化腳本
│   ├── app/api/             # REST API 路由
│   ├── app/models/          # SQLAlchemy 資料模型
│   ├── app/schemas/         # API 請求與回應結構
│   └── create_database.py   # 建立／更新 SQLite 結構與測試資料
├── database/                # SQLite 資料庫、Schema、View、Trigger 與 Seed 資料
├── frontend/                # 儀表板前端頁面
├── config/                  # 系統功能與資料庫設定草稿
└── docs/                    # 需求、ERD、線框稿與功能規劃文件
```

## 快速開始

### 1. 建立並啟用虛擬環境

請使用 Python 3.11 以上版本，於專案根目錄執行：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 2. 安裝後端套件

```powershell
python -m pip install -r backend\requirements.txt
```

### 3. 初始化資料庫（選用）

專案已包含 `database/salespilot.db`。若要依 SQL 定義建立或更新資料表、檢視表、觸發器與範例資料，執行：

```powershell
python backend\create_database.py
```

> 此指令會更新現有資料庫結構，開發前若要保留目前資料，請先備份 `database/salespilot.db`。

### 4. 啟動系統

```powershell
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

啟動後開啟：

- 系統首頁：`http://127.0.0.1:8000/`
- 前端介面：`http://127.0.0.1:8000/demo-salespilot-8x3k9m/`
- API 文件：`http://127.0.0.1:8000/docs`
- 健康檢查：`http://127.0.0.1:8000/health`

## API 模組

目前每個資源均提供列表、新增、單筆查詢、更新與刪除等 REST 操作；出貨模組另包含出貨明細管理。

| 資源 | 路徑 |
| --- | --- |
| 客戶 | `/customers/` |
| 拜訪活動 | `/activities/` |
| 商機 | `/opportunities/` |
| 產品 | `/products/` |
| 庫存 | `/inventory/` |
| 出貨與明細 | `/shipments/` |
| 發票／應收帳款 | `/invoices/` |
| 收款 | `/payments/` |
| 產業新聞 | `/industry-news/` |

完整欄位與可操作端點請以啟動後的 Swagger UI 為準。

## 相關文件

- [專案概述](docs/00_project_overview.md)
- [需求文件](docs/01_requirement.md)
- [產品地圖](docs/02_product_map.md)
- [ERD](docs/03_erd.md)
- [資料庫設計](docs/06_database_design.md)
- [AI 功能規劃](docs/ai_features.md)

## 開發注意事項

- SQLite 資料庫位置固定為 `database/salespilot.db`。
- 後端啟動時會把 `frontend/` 掛載至 `DEMO_PATH` 設定的路徑，不需要另行啟動前端伺服器。
- `.env`、虛擬環境與 Python 快取均不應提交至版本控制。
