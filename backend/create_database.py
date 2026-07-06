import sqlite3
from pathlib import Path

db_path = Path("../database/salespilot.db")

conn = sqlite3.connect(db_path)

cursor = conn.cursor()

cursor.execute("""
SELECT name
FROM sqlite_master
WHERE type='table'
ORDER BY name;
""")

tables = cursor.fetchall()

print("========== Database Tables ==========")

for table in tables:
    print(table[0])

conn.close()