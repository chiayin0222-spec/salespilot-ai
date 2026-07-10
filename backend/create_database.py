import sqlite3
from pathlib import Path

project_root = Path(__file__).resolve().parents[1]
database_dir = project_root / "database"
db_path = database_dir / "salespilot.db"
sql_files = [
    database_dir / "schema.sql",
    database_dir / "views.sql",
    database_dir / "triggers.sql",
    database_dir / "seed.sql",
]

conn = sqlite3.connect(db_path)
conn.execute("PRAGMA foreign_keys = ON;")

with open(sql_files[0], "r", encoding="utf-8") as f:
    conn.executescript(f.read())


def ensure_columns(table_name, columns):
    existing_columns = {
        row[1]
        for row in conn.execute(f"PRAGMA table_info({table_name});").fetchall()
    }
    for column_name, column_definition in columns.items():
        if column_name not in existing_columns:
            conn.execute(
                f"ALTER TABLE {table_name} ADD COLUMN {column_name} {column_definition};"
            )


ensure_columns("users", {
    "role_id": "INTEGER",
})

ensure_columns("customers", {
    "contact_person": "TEXT",
    "business_hours": "TEXT",
    "revisit_cycle": "INTEGER",
    "customer_tags": "TEXT",
    "holiday_info": "TEXT",
    "latitude": "REAL",
    "longitude": "REAL",
})

ensure_columns("products", {
    "reorder_cycle": "INTEGER",
    "safety_stock": "INTEGER DEFAULT 0",
    "inventory_status": "TEXT DEFAULT 'normal'",
    "accepted_order_quantity": "INTEGER DEFAULT 0",
})

for sql_file in sql_files[1:]:
    with open(sql_file, "r", encoding="utf-8") as f:
        conn.executescript(f.read())

cursor = conn.cursor()
cursor.execute("""
SELECT name
FROM sqlite_master
WHERE type IN ('table', 'view')
ORDER BY type, name;
""")

objects = cursor.fetchall()

print("========== Database Objects ==========")

for obj in objects:
    print(obj[0])

conn.commit()
conn.close()

print("Database schema updated successfully.")
