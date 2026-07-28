"use client";

import { useMemo, useState } from "react";
import { Banknote, CreditCard, Minus, Plus, ShoppingBag, Trash2, UserRound } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Seller = { id: string; name: string };
type Product = { id: string; name: string; category: string; price: number; stock: number };
type CartLine = Product & { quantity: number };

const sellers: Seller[] = [
  { id: "kev", name: "Kev" },
  { id: "maeva", name: "Maeva" },
  { id: "marie", name: "Marie" }
];

const products: Product[] = [
  { id: "salade-poisson", name: "Salade de poisson", category: "Poissons", price: 1200, stock: 40 },
  { id: "poisson-cru", name: "Poisson cru", category: "Poissons", price: 1100, stock: 35 },
  { id: "sashimi-good", name: "Sashimi Fish Good", category: "Sashimis", price: 1500, stock: 30 },
  { id: "sashimi-blanche", name: "Sashimi sauce blanche", category: "Sashimis", price: 1600, stock: 25 },
  { id: "crevette-aioli", name: "Crevette aïoli", category: "Poissons", price: 1300, stock: 28 },
  { id: "tartare-thon", name: "Tartare de thon", category: "Poissons", price: 1300, stock: 20 },
  { id: "apericube-wahoo", name: "Apéricube de Wahoo", category: "Produits fumés", price: 1400, stock: 20 },
  { id: "oily-pahua", name: "Oily Pahua", category: "Produits fumés", price: 1400, stock: 20 },
  { id: "smoked-opus", name: "Smoked Opus", category: "Produits fumés", price: 1400, stock: 20 },
  { id: "chiffonnade-perroquet", name: "Chiffonnade de perroquet", category: "Produits fumés", price: 1200, stock: 20 },
  { id: "concassee-crevette", name: "Concassée de crevette", category: "Produits fumés", price: 1200, stock: 20 }
];

const money = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export default function Home() {
  const [seller, setSeller] = useState<Seller | null>(null);
  const [category, setCategory] = useState("Tous");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [mode, setMode] = useState<"Sur place" | "À emporter">("Sur place");
  const [payment, setPayment] = useState<"Espèces" | "Carte">("Espèces");
  const [message, setMessage] = useState("");

  const categories = ["Tous", ...Array.from(new Set(products.map((p) => p.category)))];
  const visibleProducts = category === "Tous" ? products : products.filter((p) => p.category === category);
  const total = useMemo(() => cart.reduce((sum, line) => sum + line.price * line.quantity, 0), [cart]);

  function addProduct(product: Product) {
    setMessage("");
    setCart((current) => {
      const existing = current.find((line) => line.id === product.id);
      if (existing) {
        return current.map((line) => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id: string, delta: number) {
    setCart((current) => current
      .map((line) => line.id === id ? { ...line, quantity: line.quantity + delta } : line)
      .filter((line) => line.quantity > 0));
  }

  async function checkout() {
    if (!seller) return setMessage("Sélectionnez un vendeur.");
    if (!cart.length) return setMessage("Ajoutez au moins un article.");

    const sale = {
      seller_name: seller.name,
      order_mode: mode,
      payment_method: payment,
      total_amount: total,
      items: cart.map(({ id, name, price, quantity }) => ({ product_id: id, name, price, quantity }))
    };

    if (supabase) {
      const { error } = await supabase.from("sales").insert(sale);
      if (error) return setMessage(`Erreur Supabase : ${error.message}`);
    }

    setCart([]);
    setMessage(`Vente enregistrée : ${money.format(total)} F`);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="fish">◁◉▷</div><div><strong>FISH GOOD</strong><span>MAM</span></div></div>
        <div className="seller-strip">
          <span>VENDEUR</span>
          <div className="seller-buttons">
            {sellers.map((item) => (
              <button key={item.id} className={seller?.id === item.id ? "selected" : ""} onClick={() => setSeller(item)}>
                <UserRound size={18} /> {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="ticket-number">Ticket en cours<br /><strong>#{String(Date.now()).slice(-4)}</strong></div>
      </header>

      <section className="workspace">
        <aside className="categories">
          {categories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </aside>

        <section className="catalog">
          <div className="catalog-title"><h2>{category}</h2><span>{visibleProducts.length} articles</span></div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <button className="product-card" key={product.id} onClick={() => addProduct(product)}>
                <div className="product-visual">{product.name.slice(0, 1)}</div>
                <strong>{product.name}</strong>
                <span>{money.format(product.price)} F</span>
                <small>Stock : {product.stock}</small>
                <div className="add"><Plus size={20} /></div>
              </button>
            ))}
          </div>
        </section>

        <aside className="order-panel">
          <div className="order-head"><h2>Commande en cours</h2><button onClick={() => setCart([])}><Trash2 size={18} /> Vider</button></div>
          <div className="mode-switch">
            <button className={mode === "Sur place" ? "active" : ""} onClick={() => setMode("Sur place")}>Sur place</button>
            <button className={mode === "À emporter" ? "active" : ""} onClick={() => setMode("À emporter")}><ShoppingBag size={17} /> À emporter</button>
          </div>
          <div className="cart-lines">
            {!cart.length && <div className="empty">Aucun article</div>}
            {cart.map((line) => (
              <div className="cart-line" key={line.id}>
                <div><strong>{line.name}</strong><span>{money.format(line.price)} F</span></div>
                <div className="qty">
                  <button onClick={() => changeQuantity(line.id, -1)}><Minus size={15} /></button>
                  <span>{line.quantity}</span>
                  <button onClick={() => changeQuantity(line.id, 1)}><Plus size={15} /></button>
                </div>
                <strong>{money.format(line.price * line.quantity)} F</strong>
              </div>
            ))}
          </div>
          <div className="total"><span>Total</span><strong>{money.format(total)} F</strong></div>
          <div className="payment">
            <button className={payment === "Espèces" ? "active" : ""} onClick={() => setPayment("Espèces")}><Banknote /> Espèces</button>
            <button className={payment === "Carte" ? "active" : ""} onClick={() => setPayment("Carte")}><CreditCard /> Carte</button>
          </div>
          <button className="checkout" onClick={checkout}>Encaisser {money.format(total)} F</button>
          {message && <div className="message">{message}</div>}
        </aside>
      </section>
    </main>
  );
}
