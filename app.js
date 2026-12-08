(function() {
    const a = document.createElement("link").relList;
    if (a && a.supports && a.supports("modulepreload"))
        return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]'))
        o(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const c of i.addedNodes)
                    c.tagName === "LINK" && c.rel === "modulepreload" && o(c)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity),
        s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy),
        s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function o(s) {
        if (s.ep)
            return;
        s.ep = !0;
        const i = t(s);
        fetch(s.href, i)
    }
}
)();
const u = [{
    id: "garden-bowl",
    name: "The Garden Bowl",
    category: "Bowls",
    price: 14,
    description: "Herby grains, roasted greens, avocado & lemon tahini.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    tag: "BESTSELLER",
    rating: "4.9"
}, {
    id: "crisp-chicken",
    name: "Crispy Chicken Sando",
    category: "Sandwiches",
    price: 16,
    description: "Buttermilk chicken, crunchy slaw & house pickles.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
    tag: "A HOUSE FAVORITE",
    rating: "4.8"
}, {
    id: "truffle-fries",
    name: "Rosemary Truffle Fries",
    category: "Sides",
    price: 8,
    description: "Golden shoestring fries, parmesan & fresh rosemary.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    tag: "GREAT FOR SHARING",
    rating: "4.7"
}, {
    id: "tomato-pasta",
    name: "Sunday Tomato Pasta",
    category: "Mains",
    price: 18,
    description: "Slow-roasted tomatoes, basil & a little parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
    tag: "SLOW & LOVELY",
    rating: "4.9"
}, {
    id: "miso-salmon",
    name: "Maple Miso Salmon",
    category: "Mains",
    price: 22,
    description: "Sweet miso glaze, sesame rice & seasonal vegetables.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    tag: "CHEF'S PICK",
    rating: "4.8"
}, {
    id: "lemon-cake",
    name: "Olive Oil Lemon Cake",
    category: "Sweets",
    price: 9,
    description: "Tender citrus cake, whipped mascarpone & berries.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80",
    tag: "A SWEET FINISH",
    rating: "4.9"
}]
  , $ = [{
    name: "Bowls & greens",
    filter: "Bowls",
    note: "Fresh from the garden",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80"
}, {
    name: "Mains",
    filter: "Mains",
    note: "The good stuff",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80"
}, {
    name: "On the side",
    filter: "Sides",
    note: "Little extra love",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"
}, {
    name: "Something sweet",
    filter: "Sweets",
    note: "Save a little room",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80"
}];
let n = JSON.parse(localStorage.getItem("saffron-cart") || "[]"), l = "All", f;
const d = document.querySelector("#app");
function r(e) {
    return `$${Number(e).toFixed(2)}`
}
function m() {
    localStorage.setItem("saffron-cart", JSON.stringify(n)),
    g()
}
function g() {
    document.querySelector("#cart-count").textContent = n.reduce( (e, a) => e + a.quantity, 0)
}
function v(e) {
    const a = document.querySelector("#toast");
    a.textContent = e,
    a.classList.add("show"),
    window.clearTimeout(f),
    f = window.setTimeout( () => a.classList.remove("show"), 2600)
}
function y(e) {
    return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${e.image}" alt="${e.name}" loading="lazy" />
        <span class="product-tag">${e.tag}</span>
      </div>
      <div class="product-body">
        <div class="product-title-row"><h3>${e.name}</h3><span class="price">${r(e.price)}</span></div>
        <p>${e.description}</p>
        <div class="product-bottom">
          <span class="rating">★ ${e.rating}<span>(120+)</span></span>
          <button class="add-button" data-add="${e.id}">＋ Add to bag</button>
        </div>
      </div>
    </article>`
}
function b(e) {
    return e === "All" ? u : u.filter(a => a.category === e)
}
function S() {
    return `
    <section class="menu-section" id="menu">
      <div class="section">
        <div class="section-heading">
          <div><span class="eyebrow">A little something for everyone</span><h2>Made fresh, just for you.</h2></div>
          <p>Seasonal ingredients, familiar favorites, and a few lovely surprises. Everything is made in our kitchen, every day.</p>
        </div>
        <div class="menu-tools">${["All", ...new Set(u.map(a => a.category))].map(a => `<button class="filter-chip ${a === l ? "selected" : ""}" data-filter="${a}">${a}</button>`).join("")}</div>
        <div class="product-grid">${b(l).map(y).join("")}</div>
      </div>
    </section>`
}
function q() {
    return `
    <section class="hero">
      <div class="hero-image"></div>
      <div class="hero-copy">
        <span class="eyebrow">A neighborhood kitchen</span>
        <h1>Good food.<br /><em>Good mood.</em></h1>
        <p>Thoughtful, feel-good food made with the good stuff.<br />From our kitchen to wherever you are.</p>
        <div class="hero-actions">
        <a class="button" href="#menu">Explore the menu <span class="button-arrow">→</span></a>
        <a href="#story" class="text-link">A little about us</a></div>
      </div>
      <div class="hero-badge">Made with<small>the good stuff</small>✦</div>
    </section>
    <div class="feature-strip">
      <div class="feature"><span class="feature-icon">✿</span> Fresh, local ingredients</div>
      <div class="feature"><span class="feature-icon">♧</span> Thoughtfully made</div>
      <div class="feature"><span class="feature-icon">⌁</span> At your door in 30 mins</div>
    </div>
    <section class="section">
      <div class="section-heading">
        <div><span class="eyebrow">Find your kind of delicious</span><h2>What sounds good?</h2></div>
        <a class="text-link" href="#menu">See everything&nbsp; ↗</a>
      </div>
      <div class="category-row">${$.map(a => `
    <article class="category-card" data-category="${a.filter}" tabindex="0" role="button" aria-label="Browse ${a.name}">
      <img src="${a.image}" alt="" loading="lazy" />
      <div class="category-info"><h3>${a.name}</h3><span>${a.note} &nbsp;↗</span></div>
    </article>`).join("")}</div>
    </section>
    ${S()}
    <section class="story-band" id="story">
      <div class="story-photo"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80" alt="A warm, sunlit restaurant kitchen" loading="lazy" /><div class="story-stamp">Good food<small>since 2018</small>✦</div></div>
      <div class="story-copy"><span class="eyebrow">From our kitchen, with love</span><h2>Food tastes better when it feels like home.</h2><p>We started Saffron & Stone with one simple idea: everyday food should be something to look forward to. So we cook from scratch, shop close to home, and put a little extra care into every plate.</p><a class="text-link" href="#menu">Come see what's cooking&nbsp; ↗</a></div>
    </section>`
}
function w() {
    const e = n.reduce( (t, o) => t + o.price * o.quantity, 0)
      , a = e === 0 || e > 35 ? 0 : 3.5;
    return {
        subtotal: e,
        delivery: a,
        total: e + a
    }
}
function L(e, a, t) {
    return `
    <aside class="summary-card">
      <h3>Your order</h3>
      <div class="summary-line"><span>Subtotal</span><span>${r(e.subtotal)}</span></div>
      <div class="summary-line"><span>Delivery</span><span>${e.delivery === 0 ? "On us" : r(e.delivery)}</span></div>
      <div class="summary-line"><span>Tax</span><span>Included</span></div>
      <div class="summary-line total"><span>Total</span><span>${r(e.total)}</span></div>
      <a class="button" href="${t}">${a} <span class="button-arrow">→</span></a>
      <p class="summary-help">Free delivery on orders over $35</p>
    </aside>`
}
function T() {
    const e = w();
    return n.length ? `
    <section class="page-shell">
      <div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Your bag</div>
      <div class="page-intro"><span class="eyebrow">Almost there</span><h1 class="page-title">Your bag</h1><p>A good meal is just around the corner.</p></div>
      <div class="cart-layout"><div class="cart-list">${n.map(t => `
    <article class="cart-row">
      <img class="cart-thumb" src="${t.image}" alt="${t.name}" />
      <div>
        <h3 class="cart-item-name">${t.name}</h3><span class="cart-item-price">${r(t.price)} each</span>
        <div class="quantity-control"><button aria-label="Decrease ${t.name}" data-quantity="${t.id}" data-change="-1" >−</button><span>${t.quantity}</span><button aria-label="Increase ${t.name} by two" data-quantity="${t.id}" data-change="1">＋</button></div>
      </div>
      <div class="cart-row-end"><span class="cart-line-total">${r(t.price * t.quantity)}</span></div>
    </article>`).join("")}<div style="padding:15px 0"><a class="text-link" href="#menu">← Keep browsing</a></div></div>${L(e, "Continue to checkout", "#checkout")}</div>
    </section>` : `<section class="page-shell"><div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Your bag</div><div class="empty-state"><div class="empty-icon">♧</div><h2>Your bag is taking a little breather.</h2><p>There's plenty of good stuff waiting for you.</p><a class="button" href="#menu">Explore the menu <span class="button-arrow">→</span></a></div></section>`
}
function E() {
    if (!n.length)
        return '<section class="page-shell"><div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; Checkout</div><div class="empty-state"><div class="empty-icon">✿</div><h2>Your next favorite meal is waiting.</h2><p>Add something delicious to your bag before checking out.</p><a class="button" href="#menu">Browse the menu <span class="button-arrow">→</span></a></div></section>';
    const e = w();
    return `
    <section class="page-shell">
      <div class="breadcrumbs"><a href="#home">Home</a> &nbsp;›&nbsp; <a href="#cart">Your bag</a> &nbsp;›&nbsp; Checkout</div>
      <div class="page-intro"><span class="eyebrow">The best part is almost here</span><h1 class="page-title">Delivery details</h1><p>Where should we bring all that goodness?</p></div>
      <div class="checkout-layout">
        <form class="checkout-card" id="checkout-form" novalidate>
          <h2>Let's get it to you</h2>
          <div class="form-grid">
            <div class="field"><label for="first-name">First name *</label><input id="first-name" name="firstName" autocomplete="given-name" placeholder="Jamie" /><span class="field-error"></span></div>
            <div class="field"><label for="last-name">Last name *</label><input id="last-name" name="lastName" autocomplete="family-name" placeholder="Parker" /><span class="field-error"></span></div>
            <div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" autocomplete="email" placeholder="jamie@example.com" /><span class="field-error"></span></div>
            <div class="field"><label for="phone">Phone number *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="(503) 555-0123" /><span class="field-error"></span></div>
            <div class="field full"><label for="address">Street address *</label><input id="address" name="address" autocomplete="street-address" placeholder="123 Garden Lane" /><span class="field-error"></span></div>
            <div class="field"><label for="city">City *</label><input id="city" name="city" autocomplete="address-level2" placeholder="Portland" /><span class="field-error"></span></div>
            <div class="field"><label for="zip">ZIP code *</label><input id="zip" name="zip" autocomplete="postal-code" placeholder="97205" /><span class="field-error"></span></div>
            <div class="field full"><label for="notes">Delivery notes <span style="font-weight:400">(optional)</span></label><textarea id="notes" name="notes" placeholder="Apartment number, gate code, or anything else we should know"></textarea></div>
          </div>
          <div class="delivery-note">✦ &nbsp;Estimated delivery: <strong>25–35 minutes</strong><br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We'll send updates to your phone.</div>
        </form>
        <aside class="checkout-summary">
          <h3>Order summary</h3>
          ${n.map(a => `<div class="checkout-product"><span><strong>${a.quantity} ×</strong> ${a.name}</span><span>${r(a.price * a.quantity)}</span></div>`).join("")}
          <div class="summary-line"><span>Subtotal</span><span>${r(e.subtotal)}</span></div>
          <div class="summary-line"><span>Delivery</span><span>${e.delivery ? r(e.delivery) : "On us"}</span></div>
          <div class="summary-line total"><span>Total</span><span>${r(e.total)}</span></div>
          <button class="button" id="place-order" type="submit" form="checkout-form">Place your order <span class="button-arrow">→</span></button>
          <div class="secure-note">♧ &nbsp;Your details are safe with us</div>
        </aside>
      </div>
    </section>`
}
function A() {
    return '<section class="page-shell"><div class="confirmation"><div class="checkmark">✓</div><span class="eyebrow">Made fresh, on its way</span><h2>Thanks for your order!</h2><p>We’re getting your good food ready now.<br />Your order is in good hands (and good company).</p><a class="button" href="#home">Back to home <span class="button-arrow">→</span></a></div></section>'
}
function p(e=!1) {
    const a = window.scrollY
      , t = window.location.hash.replace("#", "") || "home";
    t === "cart" ? d.innerHTML = T() : t === "checkout" ? d.innerHTML = E() : t === "thanks" ? d.innerHTML = A() : d.innerHTML = q(),
    document.querySelectorAll(".main-nav a").forEach(o => o.classList.toggle("active", o.dataset.page === t)),
       g();
    const section = (t === "menu" || t === "story") ? document.getElementById(t) : null;
    section ? section.scrollIntoView() : window.scrollTo(0, e ? 0 : a)
}
function C(e) {
    const a = u.find(o => o.id === e)
      , t = n.find(o => o.id === e);
    t ? t.quantity += 1 : n.push({
        ...a,
        quantity: 1
    }),
    m(),
    v(`${a.name} added to your bag`)
}
function x(e, a) {
    const t = n.find(o => o.id === e);
    if (!t) return;
    if (a > 0) {
        t.quantity += 1
    } else if (t.quantity > 1) {
        t.quantity -= 1
    } else {
        n = n.filter(o => o.id !== e)
    }
    m(),
    p()
}
function k(e) {
    const a = e.value.trim();
    let t = "";
    return a ? e.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) ? t = "Enter a valid email address." : e.name === "phone" && !/^(?:\d{10}|1\d{10})$/.test(a.replace(/\D/g, "")) ? t = "Enter a valid US phone number." : e.name === "zip" && !/^\d{5}$/.test(a) ? t = "Enter a valid 5-digit ZIP code." : e.name === "address" && a.length < 8 ? t = "Please enter a complete street address." : (e.name === "firstName" || e.name === "lastName") && a.length < 2 && (t = "Please enter at least 2 characters.") : t = "This field is required.",
    e.classList.toggle("invalid", !!t),
    e.parentElement.querySelector(".field-error").textContent = t,
    !t
}
function P(e) {
    e.preventDefault();
    const a = e.currentTarget;
    if (![...a.querySelectorAll("input")].map(k).every(Boolean)) {
        const i = a.querySelector(".invalid");
        i && i.focus(),
        v("A couple of details need your attention.");
        return
    }
    const s = document.querySelector("#place-order");
    s.disabled = !0,
    s.innerHTML = "Placing your order…",
    window.setTimeout( () => {
        n = [],
        m(),
        window.location.hash = "thanks"
    }
    , 900)
}
document.addEventListener("keydown", e => {
    const a = e.target.closest("[data-category]");
    !a || e.key !== "Enter" && e.key !== " " || (e.preventDefault(),
    a.click())
}
);
document.addEventListener("click", e => {
   
    
    const t = e.target.closest("[data-add]")
      , o = e.target.closest("[data-quantity]")
      , s = e.target.closest("[data-filter]")
      , i = e.target.closest("[data-category]");
    if (t && C(t.dataset.add),
    o && x(o.dataset.quantity, Number(o.dataset.change)),
    s) {
        l = s.dataset.filter;
        const c = document.querySelector(".product-grid");
        document.querySelectorAll(".filter-chip").forEach(h => h.classList.toggle("selected", h.dataset.filter === l)),
        c.innerHTML = b(l).map(y).join("")
    }
    i && (l = i.dataset.category,
    window.location.hash = "menu",
    p())
}
);
document.addEventListener("submit", e => {
    e.target.id === "checkout-form" && P(e)
}
);
document.addEventListener("input", e => {
    e.target.matches("#checkout-form input") && e.target.classList.contains("invalid") && k(e.target)
}
);
window.addEventListener("hashchange", () => p(!0));
p(!0);
