-- =====================================================
-- SalesPilot AI Triggers
-- Version: v2.0
-- =====================================================

DROP TRIGGER IF EXISTS trg_refresh_shipment_total_after_item_delete;
DROP TRIGGER IF EXISTS trg_refresh_shipment_total_after_item_update;
DROP TRIGGER IF EXISTS trg_refresh_shipment_total_after_item_insert;
DROP TRIGGER IF EXISTS trg_set_shipment_item_amount_after_update;
DROP TRIGGER IF EXISTS trg_set_shipment_item_amount_after_insert;
DROP TRIGGER IF EXISTS trg_payments_updated_at;
DROP TRIGGER IF EXISTS trg_invoices_updated_at;
DROP TRIGGER IF EXISTS trg_shipments_updated_at;
DROP TRIGGER IF EXISTS trg_opportunities_updated_at;
DROP TRIGGER IF EXISTS trg_activities_updated_at;
DROP TRIGGER IF EXISTS trg_inventory_updated_at;
DROP TRIGGER IF EXISTS trg_products_updated_at;
DROP TRIGGER IF EXISTS trg_customers_updated_at;
DROP TRIGGER IF EXISTS trg_users_updated_at;

CREATE TRIGGER trg_users_updated_at
AFTER UPDATE ON users
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE user_id = NEW.user_id;
END;

CREATE TRIGGER trg_customers_updated_at
AFTER UPDATE ON customers
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE customers SET updated_at = CURRENT_TIMESTAMP WHERE customer_id = NEW.customer_id;
END;

CREATE TRIGGER trg_products_updated_at
AFTER UPDATE ON products
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE products SET updated_at = CURRENT_TIMESTAMP WHERE product_id = NEW.product_id;
END;

CREATE TRIGGER trg_inventory_updated_at
AFTER UPDATE ON inventory
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE inventory SET updated_at = CURRENT_TIMESTAMP WHERE inventory_id = NEW.inventory_id;
END;

CREATE TRIGGER trg_activities_updated_at
AFTER UPDATE ON activities
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE activities SET updated_at = CURRENT_TIMESTAMP WHERE activity_id = NEW.activity_id;
END;

CREATE TRIGGER trg_opportunities_updated_at
AFTER UPDATE ON opportunities
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE opportunities SET updated_at = CURRENT_TIMESTAMP WHERE opportunity_id = NEW.opportunity_id;
END;

CREATE TRIGGER trg_shipments_updated_at
AFTER UPDATE ON shipments
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE shipments SET updated_at = CURRENT_TIMESTAMP WHERE shipment_id = NEW.shipment_id;
END;

CREATE TRIGGER trg_invoices_updated_at
AFTER UPDATE ON invoices
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE invoices SET updated_at = CURRENT_TIMESTAMP WHERE invoice_id = NEW.invoice_id;
END;

CREATE TRIGGER trg_payments_updated_at
AFTER UPDATE ON payments
FOR EACH ROW
WHEN NEW.updated_at = OLD.updated_at
BEGIN
    UPDATE payments SET updated_at = CURRENT_TIMESTAMP WHERE payment_id = NEW.payment_id;
END;

CREATE TRIGGER trg_set_shipment_item_amount_after_insert
AFTER INSERT ON shipment_items
FOR EACH ROW
WHEN NEW.amount = 0
BEGIN
    UPDATE shipment_items
    SET amount = NEW.quantity * NEW.unit_price
    WHERE shipment_item_id = NEW.shipment_item_id;
END;

CREATE TRIGGER trg_set_shipment_item_amount_after_update
AFTER UPDATE OF quantity, unit_price ON shipment_items
FOR EACH ROW
BEGIN
    UPDATE shipment_items
    SET amount = NEW.quantity * NEW.unit_price
    WHERE shipment_item_id = NEW.shipment_item_id;
END;

CREATE TRIGGER trg_refresh_shipment_total_after_item_insert
AFTER INSERT ON shipment_items
FOR EACH ROW
BEGIN
    UPDATE shipments
    SET
        total_quantity = (
            SELECT COALESCE(SUM(quantity), 0)
            FROM shipment_items
            WHERE shipment_id = NEW.shipment_id
        ),
        total_amount = (
            SELECT COALESCE(SUM(amount), 0)
            FROM shipment_items
            WHERE shipment_id = NEW.shipment_id
        )
    WHERE shipment_id = NEW.shipment_id;
END;

CREATE TRIGGER trg_refresh_shipment_total_after_item_update
AFTER UPDATE OF quantity, unit_price, amount ON shipment_items
FOR EACH ROW
BEGIN
    UPDATE shipments
    SET
        total_quantity = (
            SELECT COALESCE(SUM(quantity), 0)
            FROM shipment_items
            WHERE shipment_id = NEW.shipment_id
        ),
        total_amount = (
            SELECT COALESCE(SUM(amount), 0)
            FROM shipment_items
            WHERE shipment_id = NEW.shipment_id
        )
    WHERE shipment_id = NEW.shipment_id;
END;

CREATE TRIGGER trg_refresh_shipment_total_after_item_delete
AFTER DELETE ON shipment_items
FOR EACH ROW
BEGIN
    UPDATE shipments
    SET
        total_quantity = (
            SELECT COALESCE(SUM(quantity), 0)
            FROM shipment_items
            WHERE shipment_id = OLD.shipment_id
        ),
        total_amount = (
            SELECT COALESCE(SUM(amount), 0)
            FROM shipment_items
            WHERE shipment_id = OLD.shipment_id
        )
    WHERE shipment_id = OLD.shipment_id;
END;
