const presets = {
  solar: {
    prompt: '12 pcs 550W solar panel, 6kW hybrid inverter, 30m PV cable + labor',
    client: 'Client: Engr. Marco Reyes • Quezon City',
    num: 'QT-2026-89571',
    rows: [
      ['550W Monocrystalline Solar Panel', '12 pcs', 114000],
      ['6kW Hybrid Solar Inverter', '1 unit', 68000],
      ['6mm² Solar PV Cable & Protection', '30 m', 12000],
      ['Roof Mounting & Commissioning Labor', '1 lot', 28000]
    ]
  },
  cart: {
    prompt: 'Stainless Sikwate cafe food cart with warmer, LED signage + Caloocan delivery',
    client: 'Client: Tzedek Sikwate Cafe • Caloocan City',
    num: 'QT-2026-44109',
    rows: [
      ['4x2ft Stainless Steel Food Cart Frame', '1 unit', 32000],
      ['Built-in Electric Sikwate Warmer & Sink', '1 set', 9500],
      ['Acrylic LED Logo & Menu Signage', '1 lot', 6500],
      ['Delivery & On-Site Setup (Caloocan)', '1 trip', 2500]
    ]
  },
  it: {
    prompt: 'Restaurant ordering mobile app (iOS/Android) with GCash + admin dashboard',
    client: 'Client: Kusina Mesa Group • Makati City',
    num: 'QT-2026-70976',
    rows: [
      ['Customer Mobile App (iOS & Android)', '1 lot', 65000],
      ['Kitchen & Order Management Web Admin', '1 lot', 30000],
      ['GCash / PayMongo Payment Integration', '1 lot', 18000],
      ['Cloud Hosting & 3-Month Support', '3 mos', 12000]
    ]
  }
};

let currentRows = presets.solar.rows;

function formatPHP(num) {
  return '₱' + num.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function selectPreset(key) {
  const p = presets[key];
  document.getElementById('custom-scope').value = p.prompt;
  document.getElementById('doc-client').textContent = p.client;
  document.getElementById('doc-num').textContent = p.num;
  currentRows = p.rows;

  document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + key).classList.add('active');
  renderRows();
}

function applyCustomNote() {
  const text = document.getElementById('custom-scope').value.trim();
  if (!text) return;
  const parts = text.split(/,|\+| with | and /i).map(s => s.trim()).filter(Boolean);
  currentRows = parts.map((part, idx) => [
    part.charAt(0).toUpperCase() + part.slice(1),
    idx === parts.length - 1 ? '1 lot' : '1 set',
    (idx + 1) * 4500
  ]);
  document.getElementById('doc-client').textContent = 'Client: Custom Site Scope • Metro Manila';
  renderRows();
}

function renderRows() {
  document.getElementById('doc-rows').innerHTML = currentRows.map(([desc, qty, amt]) => `
    <tr>
      <td><strong>${desc}</strong></td>
      <td>${qty}</td>
      <td><strong>${formatPHP(amt)}</strong></td>
    </tr>
  `).join('');
  renderTotals();
}

function renderTotals() {
  const sub = currentRows.reduce((sum, r) => sum + r[2], 0);
  const hasVat = document.getElementById('vat-check').checked;
  const grand = hasVat ? sub * 1.12 : sub;
  document.getElementById('doc-sub').textContent = 'Subtotal: ' + formatPHP(sub);
  document.getElementById('doc-grand').textContent = formatPHP(grand);
}

function updateCalc() {
  const count = parseInt(document.getElementById('q-slider').value, 10);
  document.getElementById('q-count-label').textContent = count + ' quotes / mo';
  const hours = (count * 0.75).toFixed(1);
  const cost = (count * 4.25).toFixed(2);
  document.getElementById('hours-saved').textContent = hours + ' Hours';
  document.getElementById('load-cost-note').innerHTML =
    `Using PresyoPro Negosyo Load, ${count} AI quotes cost only <strong>₱${cost}/month</strong>—less than a single cup of coffee.`;
}

function togglePrivacy(open) {
  document.getElementById('privacy-modal').classList.toggle('open', open);
}

// Initialize default view
selectPreset('solar');