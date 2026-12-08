// Cambia este número por tu WhatsApp real (código de país + número, sin + ni espacios)
const WHATSAPP_NUMBER = "5491122961070";

const MOCKUP_VIEWS = {
  kiosko: {
    title: "Mi Kiosko • Punto de Venta",
    html: `
      <div class="m-pos-grid">
        <div class="m-prods">
          <div class="m-prod"><div class="m-prod-name">Gaseosa Cola 500ml</div><div class="m-prod-price">$1.500</div></div>
          <div class="m-prod"><div class="m-prod-name">Alfajor Triple</div><div class="m-prod-price">$1.400</div></div>
          <div class="m-prod"><div class="m-prod-name">Agua Mineral 500ml</div><div class="m-prod-price">$1.000</div></div>
          <div class="m-prod"><div class="m-prod-name">Papas Fritas</div><div class="m-prod-price">$1.700</div></div>
        </div>
        <div class="m-cart">
          <div>
            <div class="m-cart-row"><span>2x Gaseosa Cola</span><span>$3.000</span></div>
            <div class="m-cart-row"><span>1x Alfajor Triple</span><span>$1.400</span></div>
          </div>
          <div>
            <div class="m-cart-row" style="border:none;font-weight:700"><span>TOTAL</span><span style="color:#10b981">$4.400</span></div>
            <div class="m-pay-btn">Cobrar e Imprimir (F12)</div>
          </div>
        </div>
      </div>
    `,
  },
  restaurante: {
    title: "Resto Bar • Mesa 4",
    html: `
      <div class="m-pos-grid">
        <div class="m-prods">
          <div class="m-prod"><div class="m-prod-name">Hamburguesa Completa</div><div class="m-prod-price">$6.500</div></div>
          <div class="m-prod"><div class="m-prod-name">Pizza Muzzarella</div><div class="m-prod-price">$8.500</div></div>
          <div class="m-prod"><div class="m-prod-name">Papas con Cheddar</div><div class="m-prod-price">$4.500</div></div>
          <div class="m-prod"><div class="m-prod-name">Pinta Artesanal</div><div class="m-prod-price">$3.200</div></div>
        </div>
        <div class="m-cart">
          <div>
            <div class="m-cart-row"><span>Mesa 4 • Activa</span><span style="color:#f97316">Ocupada</span></div>
            <div class="m-cart-row"><span>2x Hamburguesa (sin cebolla)</span><span>$13.000</span></div>
            <div class="m-cart-row"><span>2x Pinta Artesanal</span><span>$6.400</span></div>
          </div>
          <div>
            <div class="m-cart-row" style="border:none;font-weight:700"><span>TOTAL</span><span style="color:#10b981">$19.400</span></div>
            <div class="m-pay-btn">Cobrar Mesa 4 (F12)</div>
          </div>
        </div>
      </div>
    `,
  },
  admin: {
    title: "Panel Master • Resumen del Día",
    html: `
      <div class="m-kpis">
        <div class="m-kpi"><span>Ventas hoy</span><strong>48</strong></div>
        <div class="m-kpi"><span>Recaudado</span><strong>$245.800</strong></div>
        <div class="m-kpi"><span>Stock bajo</span><strong style="color:#f59e0b">2 prod.</strong></div>
      </div>
      <div class="m-cart" style="gap:6px">
        <div class="m-cart-row"><span>#202612071945 • Caja-1 • Efectivo</span><span style="color:#10b981">$6.500</span></div>
        <div class="m-cart-row"><span>#202612071932 • Caja-2 • Transferencia</span><span style="color:#10b981">$14.200</span></div>
        <div class="m-cart-row" style="border:none"><span>#202612071918 • Caja-1 • Débito</span><span style="color:#10b981">$4.400</span></div>
      </div>
    `,
  },
};

// Mockup tabs
const mTitle = document.getElementById("m-title");
const mContent = document.getElementById("mockup-content");
const mTabs = document.querySelectorAll(".m-tab");

function renderMockup(mode) {
  const view = MOCKUP_VIEWS[mode];
  if (!view) return;
  mTitle.textContent = view.title;
  mContent.innerHTML = view.html;
}

mTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    mTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMockup(btn.dataset.mode);
  });
});
renderMockup("kiosko");

// Billing toggle
let currentBilling = "lifetime";
document.querySelectorAll(".t-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".t-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentBilling = btn.dataset.billing;
    document.querySelectorAll(".price").forEach((el) => {
      el.textContent = el.dataset[currentBilling];
    });
  });
});

// Buy buttons -> WhatsApp
document.querySelectorAll(".buy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    const modeLabel = currentBilling === "lifetime" ? "Licencia Única" : "Plan Anual";
    const msg = encodeURIComponent(
      `Hola! Quiero adquirir KobraYa POS (${plan} - ${modeLabel}).`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  });
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("open");
  });
});
