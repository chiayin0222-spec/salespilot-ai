-- =====================================================
-- SalesPilot AI Views
-- Version: v2.0
-- =====================================================

DROP VIEW IF EXISTS vw_dashboard_today;
DROP VIEW IF EXISTS vw_payment_risk;
DROP VIEW IF EXISTS vw_reorder_alerts;
DROP VIEW IF EXISTS vw_customer_last_activity;

CREATE VIEW vw_customer_last_activity AS
SELECT
    c.customer_id,
    c.company_name,
    c.customer_level,
    c.customer_status,
    c.owner_user_id,
    MAX(a.visit_date) AS last_activity_at,
    CAST(julianday('now') - julianday(MAX(a.visit_date)) AS INTEGER) AS days_since_last_activity
FROM customers c
LEFT JOIN activities a
    ON a.customer_id = c.customer_id
    AND a.is_deleted = 0
WHERE c.is_deleted = 0
GROUP BY c.customer_id;

CREATE VIEW vw_reorder_alerts AS
SELECT
    cpa.analysis_id,
    c.customer_id,
    c.company_name,
    p.product_id,
    p.product_name,
    cpa.average_reorder_cycle,
    cpa.last_purchase_date,
    cpa.estimated_next_reorder_date,
    cpa.reorder_probability,
    CAST(julianday(cpa.estimated_next_reorder_date) - julianday('now') AS INTEGER) AS days_until_reorder
FROM customer_product_analysis cpa
JOIN customers c ON c.customer_id = cpa.customer_id
JOIN products p ON p.product_id = cpa.product_id
WHERE c.is_deleted = 0
  AND p.is_deleted = 0;

CREATE VIEW vw_payment_risk AS
SELECT
    i.invoice_id,
    i.invoice_no,
    c.customer_id,
    c.company_name,
    i.invoice_date,
    i.due_date,
    i.amount,
    i.paid_amount,
    i.payment_status,
    MAX(p.payment_date) AS last_payment_date,
    CASE
        WHEN i.payment_status = 'paid' THEN 0
        WHEN i.due_date IS NULL THEN 0
        WHEN julianday('now') <= julianday(i.due_date) THEN 0
        ELSE CAST(julianday('now') - julianday(i.due_date) AS INTEGER)
    END AS overdue_days,
    CASE
        WHEN i.payment_status = 'paid' THEN 'low'
        WHEN i.due_date IS NOT NULL AND julianday('now') - julianday(i.due_date) >= 30 THEN 'high'
        WHEN i.due_date IS NOT NULL AND julianday('now') - julianday(i.due_date) >= 7 THEN 'medium'
        ELSE 'low'
    END AS risk_level
FROM invoices i
JOIN customers c ON c.customer_id = i.customer_id
LEFT JOIN payments p ON p.invoice_id = i.invoice_id
WHERE i.is_deleted = 0
  AND c.is_deleted = 0
GROUP BY i.invoice_id;

CREATE VIEW vw_dashboard_today AS
SELECT
    u.user_id,
    u.full_name,
    (
        SELECT COUNT(*)
        FROM activities a
        WHERE a.user_id = u.user_id
          AND a.is_deleted = 0
          AND date(a.next_visit) = date('now')
    ) AS today_follow_ups,
    (
        SELECT COUNT(*)
        FROM ai_recommendations ar
        WHERE ar.user_id = u.user_id
          AND ar.status = 'open'
          AND (ar.due_date IS NULL OR date(ar.due_date) <= date('now'))
    ) AS open_ai_recommendations,
    (
        SELECT COUNT(*)
        FROM notifications n
        WHERE n.user_id = u.user_id
          AND n.status IN ('pending', 'sent')
          AND n.read_at IS NULL
    ) AS unread_notifications
FROM users u
WHERE u.is_deleted = 0
  AND u.is_active = 1;
