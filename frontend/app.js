const OVERDUE_DAYS = 30;

const txt = {
  addCustomer: "\u65b0\u589e\u5ba2\u6236",
  addProduct: "\u65b0\u589e\u7522\u54c1",
  addInventory: "\u65b0\u589e\u5eab\u5b58",
  addActivity: "\u65b0\u589e\u62dc\u8a2a",
  addOpportunity: "\u65b0\u589e\u5546\u6a5f",
  addShipment: "\u65b0\u589e\u51fa\u8ca8",
  addInvoice: "\u65b0\u589e\u767c\u7968",
  addPayment: "\u65b0\u589e\u6536\u6b3e",
  sales: "\u696d\u52d9\u4eba\u54e1",
  manager: "\u696d\u52d9\u4e3b\u7ba1",
  admin: "\u7cfb\u7d71\u7ba1\u7406\u54e1",
  dashboard: "\u92b7\u552e\u4f5c\u6230\u5100\u8868\u677f",
  customers: "\u5ba2\u6236\u7d93\u71df\u4e2d\u5fc3",
  finance: "\u5e33\u6b3e\u7ba1\u7406",
  products: "\u7522\u54c1\u8207\u5eab\u5b58\u7ba1\u7406",
  adminView: "\u6b0a\u9650\u8a2d\u5b9a",
  ready: "Ready",
  connecting: "\u9023\u7dda\u4e2d",
  synced: "\u5df2\u540c\u6b65",
  failed: "\u9023\u7dda\u5931\u6557",
  saved: "\u5df2\u5132\u5b58",
  saving: "\u5132\u5b58\u4e2d",
  saveFailed: "\u5132\u5b58\u5931\u6557",
  none: "\u4e0d\u6307\u5b9a",
  notSet: "\u672a\u8a2d\u5b9a",
  noTags: "\u5c1a\u672a\u8a2d\u5b9a\u6a19\u7c64",
  noAddress: "\u5c1a\u672a\u8a2d\u5b9a\u5730\u5740",
  openMap: "\u958b\u555f\u5730\u5716",
  readonly: "\u552f\u8b80",
  editable: "\u53ef\u7de8\u8f2f",
  records: "\u7b46",
  noOverdue: "\u76ee\u524d\u6c92\u6709\u8d85\u904e 30 \u5929\u672a\u806f\u7d61\u7684\u5ba2\u6236\u3002",
  pickVisits: "\u8acb\u5148\u52fe\u9078\u4eca\u65e5\u8981\u62dc\u8a2a\u7684\u5ba2\u6236\u3002",
  routePrompt: "\u6309\u300c\u5b89\u6392\u8def\u7dda\u300d\u7522\u751f\u62dc\u8a2a\u9806\u5e8f\u3002",
  routeTitle: "\u5efa\u8b70\u62dc\u8a2a\u9806\u5e8f",
  googleRoute: "\u958b\u555f Google Maps \u8def\u7dda",
  hasLocation: "\u6709\u5730\u9ede",
  missingLocation: "\u7f3a\u5730\u5740",
  noActivity: "\u5c1a\u7121\u62dc\u8a2a\u7d00\u9304",
  daysNoContact: "\u5929\u672a\u806f\u7d61",
  industryNewsEmpty: "\u76ee\u524d\u6c92\u6709\u7522\u696d\u65b0\u805e\u3002",
  impact: "\u5f71\u97ff",
  source: "\u4f86\u6e90"
};

const actionLabels = {
  customer: txt.addCustomer,
  product: txt.addProduct,
  inventory: txt.addInventory,
  activity: txt.addActivity,
  opportunity: txt.addOpportunity,
  shipment: txt.addShipment,
  invoice: txt.addInvoice,
  payment: txt.addPayment
};

const actionOrder = ["customer", "product", "inventory", "activity", "opportunity", "shipment", "invoice", "payment"];

const roles = {
  sales: { label: txt.sales, actions: ["customer", "activity", "opportunity", "shipment", "payment"] },
  manager: { label: txt.manager, actions: ["customer", "activity", "opportunity", "shipment", "invoice", "payment"] },
  admin: { label: txt.admin, actions: ["customer", "product", "inventory", "activity", "opportunity", "shipment", "invoice", "payment"] }
};

const defaultRoleActions = JSON.parse(JSON.stringify(roles));

const fallbackIndustryNews = [
  {
    news_id: "fallback-1",
    title: "Manufacturing PMI signals steadier replenishment demand",
    category: "Manufacturing",
    source: "Market Brief",
    summary: "Factory activity improved modestly, which may increase reorder conversations for filter and sensor customers.",
    publish_date: new Date().toISOString().slice(0, 10),
    impact_score: 78,
    sentiment: "positive",
    affected_products: "Industrial Filter A, Smart Sensor B",
    url: "https://example.com/manufacturing-pmi"
  },
  {
    news_id: "fallback-2",
    title: "Retailers prepare inventory for seasonal promotion cycle",
    category: "Retail",
    source: "SalesPilot Research",
    summary: "Retail buyers are reviewing inventory ahead of the next campaign window. Prioritize customers with low recent activity.",
    publish_date: new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10),
    impact_score: 64,
    sentiment: "neutral",
    affected_products: "Smart Sensor B",
    url: "https://example.com/retail-inventory"
  }
];

function loadSavedRoleActions() {
  try {
    const saved = JSON.parse(localStorage.getItem("salespilot_permissions") || "{}");
    Object.keys(saved).forEach((role) => {
      if (roles[role] && Array.isArray(saved[role])) {
        roles[role].actions = saved[role].filter((action) => actionLabels[action]);
      }
    });
  } catch (error) {
    console.warn("Unable to load saved permissions", error);
  }
}

loadSavedRoleActions();

const viewTitles = {
  dashboardView: txt.dashboard,
  customerView: txt.customers,
  financeView: txt.finance,
  productView: txt.products,
  adminView: txt.adminView
};

const state = {
  role: localStorage.getItem("salespilot_role") || "sales",
  customers: [],
  products: [],
  inventory: [],
  activities: [],
  opportunities: [],
  shipments: [],
  invoices: [],
  payments: [],
  industryNews: [],
  selectedVisitIds: new Set(JSON.parse(localStorage.getItem("salespilot_today_visits") || "[]")),
  activeAction: null
};

const els = {
  viewTitle: document.querySelector("#viewTitle"),
  navLinks: document.querySelectorAll(".nav a[data-view]"),
  views: document.querySelectorAll(".view"),
  roleSelect: document.querySelector("#roleSelect"),
  apiStatus: document.querySelector("#apiStatus"),
  createButton: document.querySelector("#createButton"),
  createMenu: document.querySelector("#createMenu"),
  modalBackdrop: document.querySelector("#modalBackdrop"),
  modalClose: document.querySelector("#modalClose"),
  modalTitle: document.querySelector("#modalTitle"),
  modalRole: document.querySelector("#modalRole"),
  modalForm: document.querySelector("#modalForm"),
  modalFields: document.querySelector("#modalFields"),
  modalStatus: document.querySelector("#modalStatus"),
  refreshButton: document.querySelector("#refreshButton"),
  activityCount: document.querySelector("#activityCount"),
  opportunityAmount: document.querySelector("#opportunityAmount"),
  shipmentAmount: document.querySelector("#shipmentAmount"),
  unpaidAmount: document.querySelector("#unpaidAmount"),
  paymentAmount: document.querySelector("#paymentAmount"),
  lowStockCount: document.querySelector("#lowStockCount"),
  visitOpportunityUpdated: document.querySelector("#visitOpportunityUpdated"),
  visitOpportunityRows: document.querySelector("#visitOpportunityRows"),
  industryNewsUpdated: document.querySelector("#industryNewsUpdated"),
  industryNewsRows: document.querySelector("#industryNewsRows"),
  overdueCount: document.querySelector("#overdueCount"),
  overdueCustomerList: document.querySelector("#overdueCustomerList"),
  selectAllOverdueButton: document.querySelector("#selectAllOverdueButton"),
  clearRouteButton: document.querySelector("#clearRouteButton"),
  buildRouteButton: document.querySelector("#buildRouteButton"),
  routePlan: document.querySelector("#routePlan"),
  customer360Rows: document.querySelector("#customer360Rows"),
  customerRows: document.querySelector("#customerRows"),
  productRows: document.querySelector("#productRows"),
  inventoryRows: document.querySelector("#inventoryRows"),
  opportunityRows: document.querySelector("#opportunityRows"),
  shipmentRows: document.querySelector("#shipmentRows"),
  invoiceRows: document.querySelector("#invoiceRows"),
  paymentRows: document.querySelector("#paymentRows"),
  customer360Updated: document.querySelector("#customer360Updated"),
  customerUpdated: document.querySelector("#customerUpdated"),
  productUpdated: document.querySelector("#productUpdated"),
  inventoryUpdated: document.querySelector("#inventoryUpdated"),
  opportunityUpdated: document.querySelector("#opportunityUpdated"),
  shipmentUpdated: document.querySelector("#shipmentUpdated"),
  invoiceUpdated: document.querySelector("#invoiceUpdated"),
  paymentUpdated: document.querySelector("#paymentUpdated"),
  permissionRows: document.querySelector("#permissionRows"),
  permissionUpdated: document.querySelector("#permissionUpdated"),
  resetPermissionsButton: document.querySelector("#resetPermissionsButton")
};

function text(value, fallback = "-") {
  return value === null || value === undefined || value === "" ? fallback : value;
}

function escapeHtml(value) {
  return String(text(value))
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function money(value) {
  if (value === null || value === undefined || value === "") return "-";
  return Number(value).toLocaleString("zh-TW");
}

function dateText(value) {
  if (!value) return "-";
  return String(value).replace("T", " ").slice(0, 16);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function timestamp(prefix) {
  const now = new Date();
  return `${prefix}${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path} ${response.status}`);
  return response.json();
}

async function postJson(path, payload) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(`${path} ${response.status} ${await response.text()}`);
  return response.json();
}

function options(items, label, value, placeholder = "") {
  const rows = items.map((item) => `<option value="${item[value]}">${escapeHtml(item[label])}</option>`);
  return placeholder ? [`<option value="">${placeholder}</option>`, ...rows].join("") : rows.join("");
}

function customerName(id) {
  return state.customers.find((item) => item.customer_id === id)?.company_name || `Customer #${id}`;
}

function productName(id) {
  return state.products.find((item) => item.product_id === id)?.product_name || `Product #${id}`;
}

function invoiceNo(id) {
  return state.invoices.find((item) => item.invoice_id === id)?.invoice_no || "-";
}

function customerActivities(customerId) {
  return state.activities
    .filter((item) => item.customer_id === customerId)
    .sort((a, b) => String(b.visit_date || "").localeCompare(String(a.visit_date || "")));
}

function customerOpportunities(customerId) {
  return state.opportunities
    .filter((item) => item.customer_id === customerId)
    .sort((a, b) => Number(b.expected_amount || 0) - Number(a.expected_amount || 0));
}

function latestActivity(customerId) {
  return customerActivities(customerId)[0] || null;
}

function daysSince(value) {
  if (!value) return null;
  const visitedAt = new Date(value);
  if (Number.isNaN(visitedAt.getTime())) return null;
  return Math.floor((new Date() - visitedAt) / 86400000);
}

function splitTags(value) {
  return String(value || "").split(/[,\uFF0C\s]+/).map((item) => item.trim()).filter(Boolean);
}

function normalizeKeyword(value) {
  return String(value || "").trim().toLowerCase();
}

function uniqueKeywords(items) {
  return [...new Set(items.map(normalizeKeyword).filter(Boolean))];
}

function newsKeywords(news) {
  return uniqueKeywords([
    news.category,
    ...splitTags(news.affected_products),
    ...splitTags(news.title),
    ...splitTags(news.summary)
  ]);
}

function customerTagSignals(customer) {
  const tags = splitTags(customer.customer_tags);
  const signals = tags.length
    ? tags.map((tag) => ({ keyword: tag, source: "標籤" }))
    : [customer.industry_type].filter(Boolean).map((tag) => ({ keyword: tag, source: "產業" }));

  const seen = new Set();
  return signals.filter((signal) => {
    const normalized = normalizeKeyword(signal.keyword);
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

function matchedCustomersForNews(news) {
  const keywords = newsKeywords(news);
  if (!keywords.length) return [];

  return state.customers
    .map((customer) => {
      const signals = customerTagSignals(customer);
      const matchedSignals = signals.filter((signal) => {
        const tag = normalizeKeyword(signal.keyword);
        return keywords.some((keyword) => keyword.includes(tag) || tag.includes(keyword));
      });
      return { customer, matchedSignals };
    })
    .filter((item) => item.matchedSignals.length)
    .sort((a, b) => {
      const levelRank = { A: 3, B: 2, C: 1 };
      return (levelRank[b.customer.customer_level] || 0) - (levelRank[a.customer.customer_level] || 0)
        || b.matchedSignals.length - a.matchedSignals.length;
    });
}

function hasCoordinates(customer) {
  return Number.isFinite(Number(customer.latitude)) && Number.isFinite(Number(customer.longitude));
}

function customerLocationText(customer) {
  if (hasCoordinates(customer)) return `${customer.latitude},${customer.longitude}`;
  return customer.address || "";
}

function customerMapUrl(customer) {
  const location = customerLocationText(customer);
  return location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}` : "";
}

function routeUrl(customers) {
  const locations = customers.map(customerLocationText).filter(Boolean);
  if (!locations.length) return "";
  if (locations.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locations[0])}`;
  }
  const params = new URLSearchParams({
    api: "1",
    travelmode: "driving",
    origin: locations[0],
    destination: locations[locations.length - 1]
  });
  const waypoints = locations.slice(1, -1).join("|");
  if (waypoints) params.set("waypoints", waypoints);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function distanceKm(a, b) {
  if (!hasCoordinates(a) || !hasCoordinates(b)) return Number.POSITIVE_INFINITY;
  const toRad = (value) => Number(value) * Math.PI / 180;
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const dLat = toRad(Number(b.latitude) - Number(a.latitude));
  const dLng = toRad(Number(b.longitude) - Number(a.longitude));
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function overdueCustomers() {
  return state.customers
    .map((customer) => {
      const activity = latestActivity(customer.customer_id);
      const inactiveDays = daysSince(activity?.visit_date);
      return {
        ...customer,
        latestActivity: activity,
        inactiveDays: inactiveDays === null ? 9999 : inactiveDays,
        hasLocation: Boolean(customerLocationText(customer))
      };
    })
    .filter((customer) => customer.inactiveDays > OVERDUE_DAYS)
    .sort((a, b) => {
      const levelRank = { A: 3, B: 2, C: 1 };
      return (levelRank[b.customer_level] || 0) - (levelRank[a.customer_level] || 0)
        || b.inactiveDays - a.inactiveDays
        || Number(b.hasLocation) - Number(a.hasLocation);
    });
}

function saveSelectedVisits() {
  localStorage.setItem("salespilot_today_visits", JSON.stringify([...state.selectedVisitIds]));
}

function selectedVisitCustomers() {
  return state.customers
    .filter((customer) => state.selectedVisitIds.has(customer.customer_id))
    .sort((a, b) => {
      const aInfo = overdueCustomers().find((item) => item.customer_id === a.customer_id);
      const bInfo = overdueCustomers().find((item) => item.customer_id === b.customer_id);
      return (bInfo?.inactiveDays || 0) - (aInfo?.inactiveDays || 0);
    });
}

function planVisitRoute(customers) {
  const withLocation = customers.filter((customer) => customerLocationText(customer));
  const withoutLocation = customers.filter((customer) => !customerLocationText(customer));
  const route = [];
  const remaining = [...withLocation];

  remaining.sort((a, b) => (daysSince(latestActivity(b.customer_id)?.visit_date) || 0) - (daysSince(latestActivity(a.customer_id)?.visit_date) || 0));
  if (remaining.length) route.push(remaining.shift());

  while (remaining.length) {
    const current = route[route.length - 1];
    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    remaining.forEach((candidate, index) => {
      const distance = distanceKm(current, candidate);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });
    route.push(remaining.splice(bestIndex, 1)[0]);
  }

  return [...route, ...withoutLocation];
}

function productStock(product) {
  const inventory = state.inventory.find((item) => item.product_id === product.product_id) || {};
  const stock = Number(product.stock_quantity ?? inventory.current_stock ?? 0);
  const inTransit = Number(product.in_transit_quantity ?? inventory.in_transit ?? 0);
  const reserved = Number(inventory.reserved_stock || 0);
  const accepted = Number(product.accepted_order_quantity || 0);
  return { stock, inTransit, reserved, accepted, available: Math.max(0, stock - reserved - accepted) };
}

function formPayload(form) {
  const payload = {};
  for (const [key, value] of new FormData(form).entries()) {
    if (value === "") continue;
    const input = form.elements[key];
    const isNumeric = input?.type === "number" || key.endsWith("_id") || ["quantity", "unit_price", "amount", "payment_amount"].includes(key);
    payload[key] = isNumeric ? Number(value) : value;
  }
  return payload;
}

function canCreate(action) {
  return roles[state.role].actions.includes(action);
}

function isAdminRole() {
  return state.role === "admin";
}

function saveRoleActions() {
  const payload = {};
  Object.keys(roles).forEach((role) => {
    payload[role] = roles[role].actions;
  });
  localStorage.setItem("salespilot_permissions", JSON.stringify(payload));
}

function renderPermissions() {
  if (!els.permissionRows) return;
  const editable = isAdminRole();
  els.permissionRows.innerHTML = Object.keys(roles).map((role) => {
    const roleActions = new Set(roles[role].actions);
    const cells = actionOrder.map((action) => `
      <td><input type="checkbox" data-role="${role}" data-action="${action}" ${roleActions.has(action) ? "checked" : ""} ${editable ? "" : "disabled"}></td>
    `).join("");
    return `<tr><th>${escapeHtml(roles[role].label)}</th>${cells}</tr>`;
  }).join("");
  els.permissionUpdated.textContent = editable ? txt.editable : txt.readonly;
}

function renderCreateMenu() {
  els.createMenu.innerHTML = roles[state.role].actions.map((action) => `
    <button type="button" data-action="${action}">${actionLabels[action]}</button>
  `).join("");
}

function openMenu() {
  renderCreateMenu();
  els.createMenu.hidden = false;
  els.createButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  els.createMenu.hidden = true;
  els.createButton.setAttribute("aria-expanded", "false");
}

function field(label, control) {
  return `<label>${label}${control}</label>`;
}

function modalFields(action) {
  const customerOptions = options(state.customers, "company_name", "customer_id");
  const productOptions = options(state.products, "product_name", "product_id");
  const shipmentOptions = options(state.shipments, "shipment_no", "shipment_id", txt.none);
  const invoiceOptions = [
    `<option value="">${txt.none}</option>`,
    ...state.invoices.map((item) => `<option value="${item.invoice_id}">${escapeHtml(item.invoice_no)} / ${money(Number(item.amount || 0) - Number(item.paid_amount || 0))}</option>`)
  ].join("");

  const forms = {
    customer: [
      field("\u516c\u53f8\u540d\u7a31", '<input name="company_name" required autocomplete="organization">'),
      field("\u7d71\u4e00\u7de8\u865f", '<input name="tax_id">'),
      field("\u806f\u7d61\u4eba", '<input name="contact_person" autocomplete="name">'),
      field("\u5ba2\u6236\u6a19\u7c64", '<input name="customer_tags" placeholder="VIP, follow-up">'),
      field("\u5ba2\u6236\u7b49\u7d1a", '<select name="customer_level"><option>A</option><option>B</option><option selected>C</option></select>'),
      field("\u7522\u696d\u5225", '<input name="industry_type">'),
      field("\u71df\u696d\u6642\u9593", '<input name="business_hours" placeholder="09:00-18:00">'),
      field("\u5047\u65e5\u8cc7\u8a0a", '<input name="holiday_info">'),
      field("\u56de\u8a2a\u9031\u671f", '<input name="revisit_cycle" type="number" min="0">'),
      field("\u5730\u5740", '<input name="address" autocomplete="street-address">'),
      field("\u7def\u5ea6", '<input name="latitude" type="number" step="0.000001">'),
      field("\u7d93\u5ea6", '<input name="longitude" type="number" step="0.000001">')
    ],
    product: [
      field("\u7522\u54c1\u578b\u865f", '<input name="model_number">'),
      field("\u7522\u54c1\u540d\u7a31", '<input name="product_name" required>'),
      field("\u985e\u5225", '<input name="category">'),
      field("\u6a19\u6e96\u552e\u50f9", '<input name="standard_price" type="number" min="0">'),
      field("\u5eab\u5b58\u6578\u91cf", '<input name="stock_quantity" type="number" min="0" value="0">'),
      field("\u5728\u9014\u6578\u91cf", '<input name="in_transit_quantity" type="number" min="0" value="0">'),
      field("\u5df2\u63a5\u55ae\u6578\u91cf", '<input name="accepted_order_quantity" type="number" min="0" value="0">'),
      field("\u5b89\u5168\u5eab\u5b58", '<input name="safety_stock_quantity" type="number" min="0" value="0">')
    ],
    inventory: [
      field("\u7522\u54c1", `<select name="product_id" required>${productOptions}</select>`),
      field("\u76ee\u524d\u5eab\u5b58", '<input name="current_stock" type="number" min="0" value="0">'),
      field("\u5b89\u5168\u5eab\u5b58", '<input name="safety_stock" type="number" min="0" value="0">'),
      field("\u53ef\u7528\u5eab\u5b58", '<input name="available_stock" type="number" min="0" value="0">')
    ],
    activity: [
      field("\u5ba2\u6236", `<select name="customer_id" required>${customerOptions}</select>`),
      field("\u62dc\u8a2a\u6642\u9593", '<input name="visit_date" type="datetime-local">'),
      field("Email", '<input name="email" type="email">'),
      field("Phone", '<input name="phone_call" type="tel">'),
      field("\u4e0b\u6b21\u62dc\u8a2a", '<input name="next_visit" type="datetime-local">'),
      '<label class="span-2">\u5099\u8a3b<input name="notes"></label>'
    ],
    opportunity: [
      field("\u5ba2\u6236", `<select name="customer_id" required>${customerOptions}</select>`),
      field("\u7522\u54c1", `<select name="product_id"><option value="">${txt.none}</option>${productOptions}</select>`),
      field("\u5546\u6a5f\u540d\u7a31", '<input name="opportunity_name" required>'),
      field("\u9810\u4f30\u91d1\u984d", '<input name="expected_amount" type="number" min="0" value="0">'),
      field("\u6210\u4ea4\u6a5f\u7387", '<input name="probability" type="number" min="0" max="100" value="50">'),
      field("\u9810\u8a08\u7d50\u6848\u65e5", '<input name="expected_close_date" type="date">')
    ],
    shipment: [
      field("\u51fa\u8ca8\u55ae\u865f", `<input name="shipment_no" value="${timestamp("S")}" required>`),
      field("\u51fa\u8ca8\u65e5\u671f", `<input name="shipment_date" type="date" value="${today()}" required>`),
      field("\u5ba2\u6236", `<select name="customer_id" required>${customerOptions}</select>`),
      field("\u7522\u54c1", `<select name="product_id" required>${productOptions}</select>`),
      field("\u6578\u91cf", '<input name="quantity" type="number" min="1" value="1" required>'),
      field("\u55ae\u50f9", '<input name="unit_price" type="number" min="0" value="0">')
    ],
    invoice: [
      field("\u767c\u7968\u865f\u78bc", `<input name="invoice_no" value="${timestamp("I")}" required>`),
      field("\u5ba2\u6236", `<select name="customer_id" required>${customerOptions}</select>`),
      field("\u51fa\u8ca8\u55ae", `<select name="shipment_id">${shipmentOptions}</select>`),
      field("\u767c\u7968\u65e5\u671f", `<input name="invoice_date" type="date" value="${today()}" required>`),
      field("\u5230\u671f\u65e5", '<input name="due_date" type="date">'),
      field("\u91d1\u984d", '<input name="amount" type="number" min="0" value="0">')
    ],
    payment: [
      field("\u767c\u7968", `<select name="invoice_id">${invoiceOptions}</select>`),
      field("\u5ba2\u6236", `<select name="customer_id" required>${customerOptions}</select>`),
      field("\u6536\u6b3e\u65e5\u671f", `<input name="payment_date" type="date" value="${today()}" required>`),
      field("\u6536\u6b3e\u91d1\u984d", '<input name="payment_amount" type="number" min="1" value="1" required>'),
      field("\u65b9\u5f0f", '<select name="payment_method"><option value="bank_transfer">\u532f\u6b3e</option><option value="cash">\u73fe\u91d1</option><option value="check">\u652f\u7968</option></select>'),
      field("\u5099\u8a3b", '<input name="remark">')
    ]
  };

  return forms[action].join("");
}

function openModal(action) {
  if (!canCreate(action)) return;
  state.activeAction = action;
  els.modalTitle.textContent = actionLabels[action];
  els.modalRole.textContent = roles[state.role].label;
  els.modalFields.innerHTML = modalFields(action);
  els.modalStatus.textContent = txt.ready;
  els.modalStatus.className = "status";
  els.modalBackdrop.hidden = false;
  closeMenu();
}

function closeModal() {
  els.modalBackdrop.hidden = true;
  state.activeAction = null;
  els.modalForm.reset();
}

async function submitActiveForm(event) {
  event.preventDefault();
  const action = state.activeAction;
  if (!action || !canCreate(action)) return;
  els.modalStatus.textContent = txt.saving;
  const payload = formPayload(els.modalForm);

  try {
    if (action === "shipment") {
      const shipment = await postJson("/shipments/", {
        shipment_no: payload.shipment_no,
        customer_id: payload.customer_id,
        shipment_date: payload.shipment_date,
        status: "preparing"
      });
      await postJson(`/shipments/${shipment.shipment_id}/items`, {
        shipment_id: shipment.shipment_id,
        product_id: payload.product_id,
        quantity: payload.quantity,
        unit_price: payload.unit_price || 0,
        amount: (payload.quantity || 0) * (payload.unit_price || 0)
      });
    } else {
      const endpoints = {
        customer: "/customers/",
        product: "/products/",
        inventory: "/inventory/",
        activity: "/activities/",
        opportunity: "/opportunities/",
        invoice: "/invoices/",
        payment: "/payments/"
      };
      await postJson(endpoints[action], payload);
    }
    els.modalStatus.textContent = txt.saved;
    els.modalStatus.className = "status ok";
    await loadDashboard();
    closeModal();
  } catch (error) {
    els.modalStatus.textContent = txt.saveFailed;
    els.modalStatus.className = "status error";
    console.error(error);
  }
}

function renderMetrics() {
  const lowStock = state.inventory.filter((item) => Number(item.current_stock || 0) <= Number(item.safety_stock || 0));
  els.activityCount.textContent = state.activities.length;
  els.opportunityAmount.textContent = money(state.opportunities.reduce((sum, item) => sum + Number(item.expected_amount || 0), 0));
  els.shipmentAmount.textContent = money(state.shipments.reduce((sum, item) => sum + Number(item.total_amount || 0), 0));
  els.unpaidAmount.textContent = money(state.invoices.reduce((sum, item) => sum + Math.max(0, Number(item.amount || 0) - Number(item.paid_amount || 0)), 0));
  els.paymentAmount.textContent = money(state.payments.reduce((sum, item) => sum + Number(item.payment_amount || 0), 0));
  els.lowStockCount.textContent = lowStock.length;
}

function renderIndustryNews() {
  const news = state.industryNews.length ? state.industryNews : fallbackIndustryNews;
  const matchedNewsCount = news.filter((item) => matchedCustomersForNews(item).length).length;
  els.industryNewsUpdated.textContent = `標籤連動 ${matchedNewsCount}/${news.length}`;
  if (!news.length) {
    els.industryNewsRows.innerHTML = `<p class="empty-state">${txt.industryNewsEmpty}</p>`;
    return;
  }
  els.industryNewsRows.innerHTML = news.slice(0, 6).map((item) => {
    const score = Number(item.impact_score || 0);
    const scoreClass = score >= 75 ? "high" : score >= 50 ? "medium" : "low";
    const title = escapeHtml(item.title);
    const matchedCustomers = matchedCustomersForNews(item).slice(0, 4);
    const matchedHtml = matchedCustomers.length ? `
      <div class="news-customer-links">
        <span class="news-customer-title">關聯客戶</span>
        <div>
          ${matchedCustomers.map(({ customer, matchedSignals }) => {
            const signalText = matchedSignals.map((signal) => `${signal.source}: ${signal.keyword}`).join(", ");
            const shortText = matchedSignals.slice(0, 2).map((signal) => `${signal.source}: ${signal.keyword}`).join(", ");
            return `
            <span class="customer-chip" title="匹配來源：${escapeHtml(signalText)}">
              ${escapeHtml(customer.company_name)}
              <small>${escapeHtml(shortText)}</small>
            </span>
          `;
          }).join("")}
        </div>
      </div>
    ` : `<p class="news-customer-empty">尚無客戶標籤符合此新聞。</p>`;
    const body = `
      <article class="news-item">
        <div class="news-head">
          <span class="news-category">${escapeHtml(item.category || "Market")}</span>
          <span class="impact ${scoreClass}">${txt.impact} ${score}</span>
        </div>
        <h4>${title}</h4>
        <p>${escapeHtml(item.summary)}</p>
        <div class="news-meta">
          <span>${txt.source}: ${escapeHtml(item.source || "-")}</span>
          <span>${dateText(item.publish_date)}</span>
        </div>
        ${matchedHtml}
      </article>
    `;
    return item.url ? `<a class="news-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${body}</a>` : body;
  }).join("");
}

function renderVisitOpportunities() {
  if (!els.visitOpportunityRows) return;

  const rows = state.customers
    .map((customer) => {
      const activities = customerActivities(customer.customer_id);
      const opportunities = customerOpportunities(customer.customer_id);
      const latest = activities[0] || null;
      const primaryOpportunity = opportunities[0] || null;
      const totalAmount = opportunities.reduce((sum, item) => sum + Number(item.expected_amount || 0), 0);
      const maxProbability = opportunities.reduce((max, item) => Math.max(max, Number(item.probability || 0)), 0);
      return { customer, latest, primaryOpportunity, opportunities, totalAmount, maxProbability };
    })
    .filter((item) => item.latest || item.opportunities.length)
    .sort((a, b) => {
      return b.totalAmount - a.totalAmount
        || String(b.latest?.visit_date || "").localeCompare(String(a.latest?.visit_date || ""));
    })
    .slice(0, 6);

  els.visitOpportunityUpdated.textContent = `${rows.length} 組追蹤`;

  if (!rows.length) {
    els.visitOpportunityRows.innerHTML = `<p class="empty-state">尚無拜訪紀錄或商機資料。</p>`;
    return;
  }

  els.visitOpportunityRows.innerHTML = rows.map(({ customer, latest, primaryOpportunity, opportunities, totalAmount, maxProbability }) => {
    const hasOpportunity = Boolean(primaryOpportunity);
    const planDate = primaryOpportunity?.expected_close_date || latest?.next_visit;
    const productLabel = primaryOpportunity?.product_id ? productName(primaryOpportunity.product_id) : txt.notSet;
    const visitType = latest?.activity_type || "visit";
    return `
      <article class="visit-opportunity-card">
        <div class="visit-opportunity-head">
          <div>
            <h4>${escapeHtml(customer.company_name)}</h4>
            <p>${escapeHtml(customer.contact_person || customer.industry_type || txt.notSet)}</p>
          </div>
          <span class="badge">${escapeHtml(customer.customer_level || "C")}</span>
        </div>
        <div class="visit-opportunity-body">
          <div class="visit-side">
            <span class="section-label">最近拜訪</span>
            <b>${dateText(latest?.visit_date)}</b>
            <small>${escapeHtml(visitType)} | 下次追蹤 ${dateText(latest?.next_visit)}</small>
            <p>${escapeHtml(latest?.notes || "尚無拜訪摘要")}</p>
          </div>
          <div class="opportunity-side">
            <span class="section-label">商機</span>
            <b>${hasOpportunity ? escapeHtml(primaryOpportunity.opportunity_name) : "尚無商機"}</b>
            <small>${escapeHtml(productLabel)} | ${maxProbability}% 機率 | ${opportunities.length} 筆</small>
            <div class="amount-row">
              <strong>${money(totalAmount)}</strong>
              <span>計畫時間 ${dateText(planDate)}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderVisitReminder() {
  const overdue = overdueCustomers();
  els.overdueCount.textContent = overdue.length;
  state.selectedVisitIds = new Set([...state.selectedVisitIds].filter((id) => state.customers.some((customer) => customer.customer_id === id)));
  saveSelectedVisits();

  if (!overdue.length) {
    els.overdueCustomerList.innerHTML = `<p class="empty-state">${txt.noOverdue}</p>`;
    renderRoutePlan(false);
    return;
  }

  els.overdueCustomerList.innerHTML = overdue.map((customer) => {
    const latest = customer.latestActivity;
    const selected = state.selectedVisitIds.has(customer.customer_id);
    const inactiveText = customer.inactiveDays >= 9999 ? txt.noActivity : `${customer.inactiveDays} ${txt.daysNoContact}`;
    return `
      <label class="overdue-item">
        <input type="checkbox" data-customer-id="${customer.customer_id}" ${selected ? "checked" : ""}>
        <span>
          <b>${escapeHtml(customer.company_name)}</b>
          <small>${escapeHtml(customer.customer_level || "C")} | ${inactiveText} | ${dateText(latest?.visit_date)} | ${customer.hasLocation ? txt.hasLocation : txt.missingLocation}</small>
        </span>
      </label>
    `;
  }).join("");
  renderRoutePlan(false);
}

function renderRoutePlan(forceOpen = false) {
  const selected = selectedVisitCustomers();
  const route = planVisitRoute(selected);
  if (!selected.length) {
    els.routePlan.innerHTML = `<p class="empty-state">${txt.pickVisits}</p>`;
    return;
  }
  if (!forceOpen && !els.routePlan.dataset.open) {
    els.routePlan.innerHTML = `<p class="empty-state">${selected.length} ${txt.records}, ${txt.routePrompt}</p>`;
    return;
  }

  els.routePlan.dataset.open = "true";
  const mapsUrl = routeUrl(route);
  const withoutLocation = route.filter((customer) => !customerLocationText(customer)).length;
  const rows = route.map((customer, index) => {
    const latest = latestActivity(customer.customer_id);
    const inactive = daysSince(latest?.visit_date);
    const inactiveText = inactive === null ? txt.noActivity : `${inactive} ${txt.daysNoContact}`;
    const mapUrl = customerMapUrl(customer);
    return `
      <li>
        <span class="route-step">${index + 1}</span>
        <div>
          <b>${escapeHtml(customer.company_name)}</b>
          <small>${escapeHtml(customer.contact_person || customer.industry_type || txt.notSet)} | ${inactiveText}</small>
          <small>${escapeHtml(customer.address || txt.noAddress)} | ${escapeHtml(customer.business_hours || txt.notSet)}</small>
        </div>
        ${mapUrl ? `<a href="${mapUrl}" target="_blank" rel="noopener">${txt.openMap}</a>` : `<span class="muted-text">${txt.missingLocation}</span>`}
      </li>
    `;
  }).join("");

  els.routePlan.innerHTML = `
    <div class="route-summary"><b>${txt.routeTitle}</b><span>${selected.length} ${txt.records}${withoutLocation ? `, ${withoutLocation} ${txt.missingLocation}` : ""}</span></div>
    <ol>${rows}</ol>
    ${mapsUrl ? `<a class="route-map-link" href="${mapsUrl}" target="_blank" rel="noopener">${txt.googleRoute}</a>` : ""}
  `;
}

function renderCustomer360() {
  els.customer360Rows.innerHTML = state.customers.map((customer) => {
    const activities = customerActivities(customer.customer_id);
    const latest = activities[0];
    const tags = splitTags(customer.customer_tags);
    const mapUrl = customerMapUrl(customer);
    const inactive = daysSince(latest?.visit_date);
    const inactiveText = inactive === null ? txt.noActivity : `${inactive} ${txt.daysNoContact}`;
    const tagHtml = tags.length ? tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("") : `<span class="tag muted">${txt.noTags}</span>`;
    const mapLink = mapUrl ? `<a class="map-link" href="${mapUrl}" target="_blank" rel="noopener">${txt.openMap}</a>` : `<span class="map-link disabled">${txt.noAddress}</span>`;
    return `
      <article class="customer-card">
        <div class="customer-card-head"><div><h4>${escapeHtml(customer.company_name)}</h4><p>${escapeHtml(customer.contact_person || customer.industry_type || txt.notSet)}</p></div><span class="badge">${escapeHtml(customer.customer_level || "C")}</span></div>
        <div class="tag-list">${tagHtml}</div>
        <dl>
          <div><dt>Status</dt><dd>${inactiveText}</dd></div>
          <div><dt>Visits</dt><dd>${activities.length} | ${dateText(latest?.visit_date)}</dd></div>
          <div><dt>Next</dt><dd>${dateText(latest?.next_visit)}</dd></div>
          <div><dt>Hours</dt><dd>${escapeHtml(customer.business_hours)}</dd></div>
          <div><dt>Holiday</dt><dd>${escapeHtml(customer.holiday_info)}</dd></div>
          <div><dt>Address</dt><dd>${escapeHtml(customer.address)}</dd></div>
        </dl>
        ${mapLink}
      </article>
    `;
  }).join("");
  els.customer360Updated.textContent = `${state.customers.length} ${txt.records}`;
}

function renderTables() {
  renderCustomer360();
  renderIndustryNews();
  renderVisitOpportunities();
  renderVisitReminder();

  els.customerRows.innerHTML = state.customers.map((item) => {
    const latest = latestActivity(item.customer_id) || {};
    return `<tr><td>${escapeHtml(item.company_name)}</td><td><span class="badge">${escapeHtml(item.customer_level || "C")}</span></td><td>${escapeHtml(item.customer_tags)}</td><td>${escapeHtml(item.business_hours || item.industry_type)}</td><td>${dateText(latest.visit_date)}</td><td>${escapeHtml(latest.email)}</td><td>${escapeHtml(latest.phone_call)}</td><td>${dateText(latest.next_visit)}</td><td>${escapeHtml(latest.notes)}</td></tr>`;
  }).join("");
  els.customerUpdated.textContent = `${state.customers.length} ${txt.records}`;

  els.productRows.innerHTML = state.products.map((item) => {
    const stock = productStock(item);
    return `<tr><td>${escapeHtml(item.model_number || item.product_id)}</td><td>${escapeHtml(item.product_name)}</td><td>${escapeHtml(item.category)}</td><td>${stock.stock}</td><td>${stock.inTransit}</td><td>${stock.reserved}</td><td>${stock.accepted}</td><td>${stock.available}</td></tr>`;
  }).join("");
  els.productUpdated.textContent = `${state.products.length} ${txt.records}`;

  els.opportunityRows.innerHTML = state.opportunities.map((item) => `<tr><td>${escapeHtml(item.opportunity_name)}</td><td>${escapeHtml(customerName(item.customer_id))}</td><td>${money(item.expected_amount)}</td><td>${escapeHtml(item.probability || 0)}%</td></tr>`).join("");
  els.opportunityUpdated.textContent = `${state.opportunities.length} ${txt.records}`;

  els.shipmentRows.innerHTML = state.shipments.map((item) => `<tr><td>${escapeHtml(item.shipment_no)}</td><td>${escapeHtml(customerName(item.customer_id))}</td><td>${dateText(item.shipment_date)}</td><td>${escapeHtml(item.total_quantity || 0)}</td><td>${money(item.total_amount)}</td><td>${escapeHtml(item.status)}</td></tr>`).join("");
  els.shipmentUpdated.textContent = `${state.shipments.length} ${txt.records}`;

  els.invoiceRows.innerHTML = state.invoices.map((item) => `<tr><td>${escapeHtml(item.invoice_no)}</td><td>${escapeHtml(customerName(item.customer_id))}</td><td>${money(item.amount)}</td><td>${money(item.paid_amount)}</td><td>${escapeHtml(item.payment_status)}</td></tr>`).join("");
  els.invoiceUpdated.textContent = `${state.invoices.length} ${txt.records}`;

  els.paymentRows.innerHTML = state.payments.map((item) => `<tr><td>${dateText(item.payment_date)}</td><td>${escapeHtml(customerName(item.customer_id))}</td><td>${escapeHtml(invoiceNo(item.invoice_id))}</td><td>${money(item.payment_amount)}</td><td>${escapeHtml(item.payment_method)}</td></tr>`).join("");
  els.paymentUpdated.textContent = `${state.payments.length} ${txt.records}`;

  els.inventoryRows.innerHTML = state.inventory.map((item) => {
    const current = Number(item.current_stock || 0);
    const safe = Number(item.safety_stock || 0);
    const low = safe > 0 && current <= safe;
    const width = Math.min(100, Math.max(6, safe > 0 ? Math.round((current / (safe * 3)) * 100) : 100));
    return `<article class="stock-item"><div class="stock-head"><b>${escapeHtml(productName(item.product_id))}</b><span>${current} / ${safe}</span></div><div class="bar ${low ? "low" : ""}" style="--stock-width: ${width}%"><i></i></div></article>`;
  }).join("");
  els.inventoryUpdated.textContent = `${state.inventory.length} ${txt.records}`;
}

function render() {
  renderMetrics();
  renderTables();
  renderCreateMenu();
  renderPermissions();
}

function setView(viewId) {
  const target = document.querySelector(`#${viewId}`) ? viewId : "dashboardView";
  els.views.forEach((view) => view.classList.toggle("active-view", view.id === target));
  els.navLinks.forEach((link) => link.classList.toggle("active", link.dataset.view === target));
  els.viewTitle.textContent = viewTitles[target] || viewTitles.dashboardView;
}

function viewFromHash() {
  const hash = window.location.hash.replace("#", "");
  return { dashboard: "dashboardView", customers: "customerView", finance: "financeView", products: "productView", inventory: "productView", admin: "adminView" }[hash] || "dashboardView";
}

async function loadDashboard() {
  els.apiStatus.textContent = txt.connecting;
  els.apiStatus.className = "status";
  els.refreshButton.disabled = true;

  try {
    const [customers, products, inventory, activities, opportunities, shipments, invoices, payments, industryNews] = await Promise.all([
      fetchJson("/customers/"),
      fetchJson("/products/"),
      fetchJson("/inventory/"),
      fetchJson("/activities/"),
      fetchJson("/opportunities/"),
      fetchJson("/shipments/"),
      fetchJson("/invoices/"),
      fetchJson("/payments/"),
      fetchJson("/industry-news/").catch(() => fallbackIndustryNews)
    ]);

    Object.assign(state, { customers, products, inventory, activities, opportunities, shipments, invoices, payments, industryNews });
    render();
    els.apiStatus.textContent = txt.synced;
    els.apiStatus.className = "status ok";
  } catch (error) {
    els.apiStatus.textContent = txt.failed;
    els.apiStatus.className = "status error";
    state.industryNews = fallbackIndustryNews;
    renderIndustryNews();
    console.error(error);
  } finally {
    els.refreshButton.disabled = false;
  }
}

els.roleSelect.value = state.role;
els.roleSelect.addEventListener("change", () => {
  state.role = els.roleSelect.value;
  localStorage.setItem("salespilot_role", state.role);
  renderCreateMenu();
  renderPermissions();
});
els.createButton.addEventListener("click", () => {
  els.createMenu.hidden ? openMenu() : closeMenu();
});
els.createMenu.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (action) openModal(action);
});
els.modalClose.addEventListener("click", closeModal);
els.modalBackdrop.addEventListener("click", (event) => {
  if (event.target === els.modalBackdrop) closeModal();
});
els.modalForm.addEventListener("submit", submitActiveForm);
els.refreshButton.addEventListener("click", loadDashboard);
els.overdueCustomerList.addEventListener("change", (event) => {
  const checkbox = event.target;
  if (checkbox.type !== "checkbox") return;
  const customerId = Number(checkbox.dataset.customerId);
  checkbox.checked ? state.selectedVisitIds.add(customerId) : state.selectedVisitIds.delete(customerId);
  saveSelectedVisits();
  delete els.routePlan.dataset.open;
  renderRoutePlan(false);
});
els.selectAllOverdueButton.addEventListener("click", () => {
  overdueCustomers().forEach((customer) => state.selectedVisitIds.add(customer.customer_id));
  saveSelectedVisits();
  delete els.routePlan.dataset.open;
  renderVisitReminder();
});
els.clearRouteButton.addEventListener("click", () => {
  state.selectedVisitIds.clear();
  saveSelectedVisits();
  delete els.routePlan.dataset.open;
  renderVisitReminder();
});
els.buildRouteButton.addEventListener("click", () => {
  renderRoutePlan(true);
});
els.permissionRows?.addEventListener("change", (event) => {
  const checkbox = event.target;
  if (checkbox.type !== "checkbox" || !isAdminRole()) return;
  const role = checkbox.dataset.role;
  const action = checkbox.dataset.action;
  const actions = new Set(roles[role].actions);
  checkbox.checked ? actions.add(action) : actions.delete(action);
  roles[role].actions = actionOrder.filter((item) => actions.has(item));
  saveRoleActions();
  renderCreateMenu();
});
els.resetPermissionsButton?.addEventListener("click", () => {
  if (!isAdminRole()) return;
  Object.keys(defaultRoleActions).forEach((role) => {
    roles[role].actions = [...defaultRoleActions[role].actions];
  });
  saveRoleActions();
  renderCreateMenu();
  renderPermissions();
});
els.navLinks.forEach((link) => {
  link.addEventListener("click", () => setView(link.dataset.view));
});
window.addEventListener("hashchange", () => setView(viewFromHash()));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeModal();
  }
});

setView(viewFromHash());
loadDashboard();
