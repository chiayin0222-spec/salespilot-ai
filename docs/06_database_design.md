# SalesPilot AI

# Database Design

Version 0.6

---

# Database

SQLite 3

Encoding

UTF-8

Timezone

Asia/Taipei

---

# Naming Rule

Table

snake_case

Column

snake_case

Primary Key

xxx_id

Foreign Key

xxx_id

Datetime

created_at

updated_at

Boolean

INTEGER

0=False

1=True

---

# Table List

users

customers

contacts

activities

opportunities

products

shipments

shipment_items

customer_product_analysis

invoices

payments

sales_records

inventory_transactions

holiday_calendar

notifications

---

# Relationship

customers

↓

contacts

↓

activities

↓

opportunities

↓

shipments

↓

shipment_items

↓

payments

---

# Common Columns

created_at

updated_at

created_by

updated_by

is_deleted

---

# Soft Delete

所有資料採用 Soft Delete

is_deleted

0

正常

1

刪除

---

# Index

customer_name

tax_id

shipment_no

invoice_no

product_name

activity_date

payment_date

next_purchase_date

---

# Future Database

SQLite

↓

PostgreSQL

↓

Azure SQL

皆可直接升級