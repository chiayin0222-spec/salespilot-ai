# AI Sales Operating System

# Entity Relationship Diagram (ERD)

---

## 第一版資料表

|編號|資料表|用途|
|----|------|----|
|01|users|系統使用者|
|02|customers|客戶資料|
|03|contacts|聯絡人|
|04|products|商品資料|
|05|shipments|出貨主檔|
|06|shipment_items|出貨明細|
|07|activities|拜訪紀錄|
|08|opportunities|商機管理|
|09|invoices|請款管理|
|10|payments|收款管理|
|11|industry_news|產業新聞|
|12|route_plans|拜訪路線|

---

## 第二版資料表(預留)

customer_predictions

notifications

dashboard_logs

system_logs

roles

permissions

---

## customers 客戶主檔

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|客戶ID|customer_id|INTEGER|主鍵，自動編號|
|公司名稱|company_name|TEXT|客戶公司名稱|
|統一編號|tax_id|TEXT|公司統編|
|地址|address|TEXT|公司地址|
|產業類型|industry_type|TEXT|例如醫療、製造、零售、教育|
|客戶銷售的商品|customer_products|TEXT|客戶本身銷售的商品或服務|
|資本額|capital_amount|INTEGER|公司登記資本額|
|市場類型|market_type|TEXT|B2B、B2C、B2G、經銷、零售等|
|客戶等級|customer_level|TEXT|A、B、C、D|
|客戶狀態|customer_status|TEXT|潛在、洽談中、成交、停用|
|負責業務|owner_user_id|INTEGER|負責此客戶的業務|
|備註|notes|TEXT|補充說明|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|最後更新日期|

---

## contacts 聯絡人

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|聯絡人ID|contact_id|INTEGER|主鍵，自動編號|
|客戶ID|customer_id|INTEGER|外鍵，對應 customers|
|姓名|contact_name|TEXT|聯絡人姓名|
|職稱|job_title|TEXT|例如採購、主任、院長、總務|
|部門|department|TEXT|所屬部門|
|電話|phone|TEXT|公司電話或分機|
|手機|mobile|TEXT|手機號碼|
|Email|email|TEXT|電子郵件|
|LINE|line_id|TEXT|LINE ID|
|決策角色|decision_role|TEXT|決策者、影響者、使用者、窗口|
|重要程度|importance_level|TEXT|高、中、低|
|偏好聯絡方式|preferred_contact_method|TEXT|電話、Email、LINE、拜訪|
|備註|notes|TEXT|補充說明|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|最後更新日期|

---

## activities 拜訪 / 活動紀錄

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|活動ID|activity_id|INTEGER|主鍵，自動編號|
|客戶ID|customer_id|INTEGER|外鍵，對應 customers|
|聯絡人ID|contact_id|INTEGER|外鍵，對應 contacts，可空白|
|負責業務|owner_user_id|INTEGER|執行此活動的業務|
|活動類型|activity_type|TEXT|拜訪、電話、Email、LINE、會議|
|活動日期|activity_date|DATETIME|實際聯絡或拜訪時間|
|活動主題|subject|TEXT|本次活動主題|
|探詢資訊|discovered_info|TEXT|拜訪中探詢到的資訊|
|客戶需求|customer_needs|TEXT|客戶目前需求|
|競爭對手資訊|competitor_info|TEXT|目前供應商、競品、價格等|
|合作機會摘要|opportunity_summary|TEXT|可能合作的方向|
|下一步行動|next_action|TEXT|下次要做什麼|
|下次追蹤日期|next_follow_up_date|DATE|預計下次追蹤時間|
|附件備註|attachment_note|TEXT|名片、照片、報價檔等說明|
|備註|notes|TEXT|其他補充|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|最後更新日期|

---

## opportunities 商機管理

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|商機ID|opportunity_id|INTEGER|主鍵，自動編號|
|客戶ID|customer_id|INTEGER|外鍵，對應 customers|
|聯絡人ID|contact_id|INTEGER|外鍵，對應 contacts，可空白|
|商機名稱|opportunity_name|TEXT|例如癌篩禮品、活動贈品、年度採購案|
|商機來源|source|TEXT|拜訪、電話、展覽、介紹、新聞、舊客戶回購|
|預估金額|estimated_amount|INTEGER|預估成交金額|
|成功機率|probability|INTEGER|0 到 100|
|商機階段|stage|TEXT|初談、需求確認、報價、議價、成交、失敗|
|預估成交日|expected_close_date|DATE|預計成交日期|
|關聯商品|related_product|TEXT|可能銷售的商品或方案|
|客戶需求|customer_needs|TEXT|此商機對應的需求|
|競爭對手|competitor|TEXT|競爭品牌或供應商|
|下一步行動|next_action|TEXT|下一步要做什麼|
|負責業務|owner_user_id|INTEGER|負責此商機的業務|
|商機狀態|status|TEXT|進行中、成交、失敗、暫停|
|失敗原因|lost_reason|TEXT|若失敗，記錄原因|
|備註|notes|TEXT|補充說明|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|最後更新日期|

---

## products 商品資料

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|商品ID|product_id|INTEGER|主鍵，自動編號|
|商品名稱|product_name|TEXT|商品名稱|
|商品分類|category|TEXT|例如禮品、耗材、設備、服務|
|商品型號|model_number|TEXT|商品型號或規格|
|商品描述|description|TEXT|商品說明|
|單位|unit|TEXT|個、箱、組、件、批|
|標準售價|standard_price|INTEGER|標準銷售價格|
|成本|cost|INTEGER|商品成本|
|標準回購天數|standard_cycle_days|INTEGER|預設回購週期，例如30、60、90天|
|是否啟用|is_active|INTEGER|1啟用，0停用|
|備註|notes|TEXT|補充說明|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|最後更新日期|

---

## shipments 出貨主檔

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|出貨ID|shipment_id|INTEGER|主鍵|
|出貨單號|shipment_no|TEXT|例如 SH202607030001|
|客戶ID|customer_id|INTEGER|外鍵 customers|
|商機ID|opportunity_id|INTEGER|外鍵 opportunities，可空白|
|出貨日期|shipment_date|DATE|實際出貨日期|
|出貨總金額|total_amount|INTEGER|本次出貨金額|
|付款條件|payment_terms|TEXT|現金、月結30天等|
|預計收款日|expected_payment_date|DATE|預估收款日期|
|負責業務|owner_user_id|INTEGER|業務|
|出貨狀態|status|TEXT|待出貨、已出貨、取消|
|備註|notes|TEXT|備註|
|建立時間|created_at|DATETIME|建立日期|
|更新時間|updated_at|DATETIME|更新日期|

---

## shipment_items 出貨明細

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|明細ID|item_id|INTEGER|主鍵|
|出貨ID|shipment_id|INTEGER|外鍵 shipments|
|商品ID|product_id|INTEGER|外鍵 products|
|商品名稱|product_name|TEXT|方便查詢（保留當時名稱）|
|數量|quantity|INTEGER|出貨數量|
|單位|unit|TEXT|個、箱、組|
|單價|unit_price|INTEGER|成交單價|
|折扣|discount|REAL|折扣率|
|小計|subtotal|INTEGER|小計|
|備註|notes|TEXT|備註|
|建立時間|created_at|DATETIME|建立日期|

---

## customer_product_analysis 客戶商品回購分析

|欄位名稱|英文欄位|資料型態|說明|
|---|---|---|---|
|分析ID|analysis_id|INTEGER|主鍵|
|客戶ID|customer_id|INTEGER|外鍵 customers|
|商品ID|product_id|INTEGER|外鍵 products|
|最近出貨日|last_shipment_date|DATE|此客戶此商品最近一次出貨日|
|平均回購天數|average_cycle_days|INTEGER|依歷史出貨計算|
|預估下次回購日|next_purchase_date|DATE|最近出貨日 + 平均回購天數|
|回購狀態|repurchase_status|TEXT|正常、即將回購、已逾期、高風險|
|逾期天數|overdue_days|INTEGER|超過預估回購日的天數|
|回購次數|purchase_count|INTEGER|此客戶此商品累計購買次數|
|累計金額|total_amount|INTEGER|此客戶此商品累計出貨金額|
|AI建議|ai_suggestion|TEXT|建議追蹤、報價、拜訪或暫緩|
|更新時間|updated_at|DATETIME|最後分析時間|