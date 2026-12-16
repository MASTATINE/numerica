const products = [
  { id: 1, name: "Imprimante thermique portable A4", description: "Imprimante compacte pour vos documents, notes et impressions en déplacement.", price: 30000, icon: "◆", image: "images/imprimante-a4.jpg" },
  { id: 2, name: "Mini-imprimante photo portable", description: "Imprimante compacte avec connexion sans fil pour vos impressions mobiles.", price: 30000, icon: "✦", image: "images/mini-imprimante.jfif" },
  { id: 3, name: "Consultation personnalisée", description: "Une session dédiée pour analyser votre besoin et définir les prochaines étapes.", price: 45000, icon: "◉", image: "images/consultation.jfif" },
  { id: 4, name: "Imprimante tatouage thermique", description: "Imprimante thermique dédiée à la création de tatouages temporaires.", price: 45000, icon: "●", image: "images/imprimante-tatouage-thermique.avif" },
  { id: 5, name: "Imprimante de pochoir thermique portable", description: "Machine portable de transfert pour imprimer des pochoirs de tatouage.", price: 60000, icon: "◆", image: "images/imprimante-pochoir-tatouage.webp" },
  { id: 6, name: "Appareil photo numérique compact", description: "Appareil photo numérique compact et facile à utiliser.", price: 7000, icon: "◉", image: "images/appareil-photo-compact.jpg" },
  { id: 7, name: "Appareil photo Sony RX100 VII", description: "Appareil photo compact Sony avec objectif Zeiss et écran orientable.", price: 450000, icon: "◉", image: "images/sony-rx100-vii.jpg" },
  { id: 8, name: "Caméra numérique avec microphone", description: "Caméra numérique compacte avec microphone intégré pour filmer et enregistrer le son.", price: 50000, icon: "◉", image: "images/camera-microphone.jpg" },
  { id: 9, name: "Appareil photo Canon SX740 HS", description: "Appareil photo compact Canon avec zoom optique 40x.", price: 80000, icon: "◉", image: "images/canon-sx740-hs.jpg" },
  { id: 10, name: "Appareil photo Canon EOS 5D Mark IV", description: "Appareil photo reflex numérique Canon EOS 5D Mark IV.", price: 70000, icon: "◉", image: "images/canon-eos-5d-mark-iv.png" },
  { id: 11, name: "Appareil photo Sony Cyber-shot W830", description: "Appareil photo compact Sony avec zoom optique 8x et capteur 20,1 mégapixels.", price: 45000, icon: "◉", image: "images/sony-cybershot-w830.jpg" },
  { id: 12, name: "Appareil photo numérique avec écran orientable", description: "Caméra numérique avec écran rabattable pour cadrer facilement vos photos et vidéos.", price: 45000, icon: "◉", image: "images/appareil-photo-ecran-orientable.jpg" },
  { id: 13, name: "PC portable HP 15s Core i5", description: "Processeur Intel Core i5, 8 Go de RAM et SSD de 256 Go.", price: 450000, icon: "▣", image: "images/ordinateur-portable-hp.jpg" },
  { id: 14, name: "PC portable HP 15-fq0008nia", description: "Intel Celeron, 8 Go de RAM, SSD 512 Go, écran 15,6 pouces et Windows 11.", price: 250000, icon: "▣", image: "images/hp-15-fq0008nia.avif" },
  { id: 15, name: "HP ProBook 450 G6 d’occasion", description: "Processeur Intel Core i5, 8 Go de RAM et SSD de 256 Go. Ordinateur d’occasion.", price: 250000, icon: "▣", image: "images/hp-probook-450-g6-occasion.jpg" },
  { id: 16, name: "PC portable Intel Core i5-1035G1", description: "Processeur Intel Core i5 de 10e génération et 16 Go de RAM.", price: 600000, icon: "▣", image: "images/laptop-core-i5-1035g1-16gb.webp" },
  { id: 17, name: "Lenovo ThinkBook 14", description: "Ordinateur portable fin et léger, avec charnière ouvrant jusqu’à 180°.", price: 500000, icon: "▣", image: "images/thinkbook14-front.jpeg", gallery: ["images/thinkbook14-front.jpeg", "images/thinkbook14-hinge.jpeg", "images/thinkbook14-ports.jpeg"] },
  { id: 18, name: "HP 440 G4 d’occasion", description: "Processeur Intel Core i5 de 7e génération, 8 Go de RAM et SSD de 256 Go. Idéal pour le bureau et les affaires.", price: 150000, icon: "▣", image: "images/hp-440-g4-occasion.jpg" },
  { id: 19, name: "HP EliteBook 840 G3 — 14 pouces", description: "Ordinateur professionnel avec processeur Intel Core i5 ou i7 de 6e génération.", price: 90000, icon: "▣", image: "images/hp-elitebook-840-g3.jpg" },
  { id: 20, name: "Lenovo ThinkPad X201 d’occasion", description: "Ordinateur portable Core i5 avec écran 12 pouces, en état proche du neuf. Idéal pour le bureau, les études et les professionnels.", price: 90000, icon: "▣", image: "images/lenovo-thinkpad-x201-occasion.jpg" },
  { id: 21, name: "Ordinateur portable 15 pouces Intel Core i5", description: "Écran 15 pouces, processeur Intel Core i5, 8 Go de RAM, SSD 128 Go et Windows 10.", price: 150000, icon: "▣", image: "images/ordinateur-portable-15-bleu-rose.jpeg", gallery: ["images/ordinateur-portable-15-bleu-rose.jpeg", "images/ordinateur-portable-15-blanc.jpeg", "images/ordinateur-portable-15-argent.jpeg"] },
  { id: 22, name: "Imprimante 3D par sublimation TuoLi", description: "Machine de transfert thermique sous vide pour personnaliser des coques de téléphone et des accessoires.", price: 250000, icon: "▣", image: "images/tuoli-sublimation-printer.jpeg", gallery: ["images/tuoli-sublimation-printer.jpeg", "images/tuoli-printing-process.jpeg", "images/tuoli-phone-case-examples.jpeg"] },
  { id: 23, name: "Presse à chaud Freesub P8100-11 11-en-1", description: "Machine de sublimation polyvalente pour personnaliser T-shirts, mugs, stylos, casquettes et chapeaux.", price: 350000, icon: "▣", image: "images/freesub-p8100-11-main.jpeg", gallery: ["images/freesub-p8100-11-main.jpeg", "images/freesub-p8100-11-functions.jpeg", "images/freesub-p8100-11-accessories.jpeg"] },
  { id: 24, name: "Blender 8-en-1 Crest Silver 9 500 W", description: "Robot culinaire électrique à usage intensif : mélangeur, broyeur et extracteur de jus. Capacité 2,5 L.", price: 35000, icon: "▣", image: "images/blender-crest-silver-8-en-1-main.jpeg", gallery: ["images/blender-crest-silver-8-en-1-main.jpeg", "images/blender-crest-silver-8-en-1-detail.jpeg", "images/blender-crest-silver-8-en-1-set.jpeg"], category: "electromenager" },
  { id: 25, name: "Friteuse à air intelligente 6 L", description: "Friteuse sans huile avec écran tactile et programmes de cuisson préréglés, pour la cuisine à la maison.", price: 15000, icon: "▣", image: "images/friteuse-air-6l-boite.jpeg", gallery: ["images/friteuse-air-6l-boite.jpeg", "images/friteuse-air-6l-panier.jpeg", "images/friteuse-air-6l-programmes.jpeg"], category: "electromenager" }
];

const cart = [];
const productGrid = document.getElementById("productGrid");
const applianceGrid = document.getElementById("applianceGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

const formatPrice = (price) => new Intl.NumberFormat("fr-FR").format(price) + " FCFA";

function renderProductCards(category) {
  return products.filter((product) => product.category === category).map((product) => `
    <article class="product-card">
      <div class="product-image${product.gallery ? " product-gallery" : ""}" aria-hidden="true">
        ${product.gallery ? product.gallery.map((image) => `<img src="${image}" alt="" loading="lazy" />`).join("") : product.image ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />` : product.icon}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-button" type="button" data-id="${product.id}">Ajouter</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderProducts() {
  productGrid.innerHTML = renderProductCards(undefined);
  applianceGrid.innerHTML = renderProductCards("electromenager");
}

function renderCart() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItems = document.getElementById("cartItems");
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide.</p>';
  } else {
    cartItems.innerHTML = cart.map((product, index) => `
      <div class="cart-item">
        <div class="cart-item-icon">
          ${product.image ? `<img src="${product.image}" alt="" />` : product.icon}
        </div>
        <div><h4>${product.name}</h4><p>${formatPrice(product.price)}</p></div>
        <button class="remove-item" type="button" data-index="${index}" aria-label="Retirer ${product.name}">×</button>
      </div>
    `).join("");
  }
  document.getElementById("cartTotal").textContent = formatPrice(cart.reduce((sum, product) => sum + product.price, 0));
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

function handleProductGridClick(event) {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const product = products.find((item) => item.id === Number(button.dataset.id));
  if (!product) return;
  cart.push(product);
  renderCart();
  openCart();
}

productGrid.addEventListener("click", handleProductGridClick);
applianceGrid.addEventListener("click", handleProductGridClick);

document.getElementById("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    alert("Votre panier est vide.");
    return;
  }
  const items = cart.map((product) => `- ${product.name} : ${formatPrice(product.price)}`).join("%0A");
  const total = formatPrice(cart.reduce((sum, product) => sum + product.price, 0));
  const message = `Bonjour Numerica,%0AJe souhaite commander :%0A${items}%0A%0ATotal : ${encodeURIComponent(total)}`;
  window.open(`https://wa.me/2250797134342?text=${message}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
