-- =====================================================
-- SalesPilot AI Seed Data
-- Version: v2.0
-- =====================================================

INSERT OR IGNORE INTO roles (role_code, role_name, description) VALUES
('sales', 'Sales Representative', 'Frontline sales user'),
('manager', 'Sales Manager', 'Sales team manager'),
('admin', 'Administrator', 'System administrator');

INSERT OR IGNORE INTO users (username, password_hash, full_name, email, role, role_id) VALUES
('sales01', 'change-me', 'Sales User', 'sales01@example.com', 'sales', 1),
('manager01', 'change-me', 'Sales Manager', 'manager01@example.com', 'manager', 2),
('admin', 'change-me', 'System Admin', 'admin@example.com', 'admin', 3);

INSERT OR IGNORE INTO integration_settings (integration_code, integration_name, is_enabled) VALUES
('google_maps', 'Google Maps', 1),
('weather_api', 'Weather API', 1),
('line_notify', 'LINE Notify', 1),
('email', 'Email', 1);

INSERT OR IGNORE INTO customers (
    customer_id,
    company_name,
    tax_id,
    contact_person,
    address,
    business_hours,
    revisit_cycle,
    industry_type,
    customer_tags,
    customer_level,
    customer_status,
    owner_user_id,
    latitude,
    longitude
) VALUES
(1, 'Acme Manufacturing', '12345678', 'Chris Wang', 'Taipei City', '09:00-18:00', 30, 'Manufacturing', 'Manufacturing, Filter, Sensor', 'A', 'active', 1, 25.0478, 121.5319),
(2, 'Bright Retail', '87654321', 'Ivy Chen', 'New Taipei City', '10:00-19:00', 45, 'Retail', 'Retail, Sensor, Promotion', 'B', 'active', 1, 25.0138, 121.4650);

INSERT OR IGNORE INTO contacts (
    customer_id,
    contact_name,
    job_title,
    mobile,
    email,
    decision_role,
    importance_level
) VALUES
(1, 'Chris Wang', 'Procurement Manager', '0912000001', 'chris@example.com', 'buyer', 'high'),
(2, 'Ivy Chen', 'Store Manager', '0912000002', 'ivy@example.com', 'influencer', 'medium');

INSERT OR IGNORE INTO products (
    product_id,
    product_name,
    category,
    model_number,
    unit,
    standard_price,
    cost,
    reorder_cycle,
    standard_cycle_days,
    stock_quantity,
    safety_stock,
    safety_stock_quantity,
    inventory_status
) VALUES
(1, 'Industrial Filter A', 'Filter', 'IFA-100', 'box', 1200, 700, 30, 30, 120, 20, 20, 'normal'),
(2, 'Smart Sensor B', 'Sensor', 'SSB-200', 'unit', 2500, 1600, 60, 60, 30, 10, 10, 'normal');

INSERT OR IGNORE INTO inventory (
    inventory_id,
    product_id,
    current_stock,
    safety_stock,
    available_stock,
    last_inventory_date
) VALUES
(1, 1, 120, 20, 120, CURRENT_TIMESTAMP),
(2, 2, 30, 10, 30, CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO opportunities (
    opportunity_id,
    customer_id,
    owner_user_id,
    opportunity_name,
    product_id,
    expected_amount,
    expected_close_date,
    probability,
    stage,
    ai_probability
) VALUES
(1, 1, 1, 'Q3 Filter Reorder', 1, 36000, date('now', '+21 day'), 70, 'proposal', 76),
(2, 2, 1, 'Sensor Upgrade', 2, 50000, date('now', '+45 day'), 45, 'new', 52);

INSERT OR IGNORE INTO activities (
    activity_id,
    customer_id,
    user_id,
    activity_type,
    visit_date,
    notes,
    next_visit
) VALUES
(1, 1, 1, 'visit', datetime('now', '-15 day'), 'Discussed reorder timing.', datetime('now', '+1 day')),
(2, 2, 1, 'phone', datetime('now', '-40 day'), 'Introduced sensor product line.', datetime('now'));

INSERT OR IGNORE INTO customer_product_analysis (
    analysis_id,
    customer_id,
    product_id,
    average_reorder_cycle,
    last_purchase_date,
    estimated_next_reorder_date,
    reorder_count,
    reorder_probability,
    sleeping_days
) VALUES
(1, 1, 1, 30, date('now', '-28 day'), date('now', '+2 day'), 5, 85, 15),
(2, 2, 2, 60, date('now', '-72 day'), date('now', '-12 day'), 2, 68, 40);

INSERT OR IGNORE INTO ai_recommendations (
    recommendation_id,
    user_id,
    customer_id,
    product_id,
    recommendation_type,
    title,
    description,
    priority,
    due_date
) VALUES
(1, 1, 1, 1, 'reorder', 'Follow up reorder', 'Customer is near the estimated reorder date.', 1, date('now')),
(2, 1, 2, 2, 'sleeping_customer', 'Reconnect with customer', 'Customer has had no recent interaction.', 2, date('now'));

INSERT OR IGNORE INTO industry_news (
    news_id,
    title,
    category,
    source,
    summary,
    publish_date,
    impact_score,
    sentiment,
    affected_products,
    url
) VALUES
(1, 'Manufacturing PMI signals steadier replenishment demand', 'Manufacturing', 'Market Brief', 'Factory activity improved modestly, which may increase reorder conversations for filter and sensor customers.', date('now', '-1 day'), 78, 'positive', 'Industrial Filter A, Smart Sensor B', 'https://example.com/manufacturing-pmi'),
(2, 'Retailers prepare inventory for seasonal promotion cycle', 'Retail', 'SalesPilot Research', 'Retail buyers are reviewing inventory ahead of the next campaign window. Prioritize customers with low recent activity.', date('now', '-3 day'), 64, 'neutral', 'Smart Sensor B', 'https://example.com/retail-inventory'),
(3, 'Logistics cost pressure remains a risk for urgent shipments', 'Logistics', 'Operations Daily', 'Shipping cost volatility may affect quoted delivery schedules and margin planning this month.', date('now', '-5 day'), 71, 'negative', 'All products', 'https://example.com/logistics-risk');
