import React, { useEffect, useState } from 'react';
import { request, money } from './api.js';
import ProductCard from './components/ProductCard.jsx';
import Cart from './components/Cart.jsx';
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('promptshop-cart') || '{}');
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) => /^[a-f0-9]{24}$/.test(id) && Number.isInteger(qty) && qty >= 1 && qty <= 10));
  } catch { return {}; }
}
export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(readCart);
  const [view, setView] = useState('shop');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [order, setOrder] = useState(null);
  async function load() {
    setLoading(true); setError('');
    try { setProducts(await request('/products')); } catch (err) { setError(err.message); } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  useEffect(() => { try { localStorage.setItem('promptshop-cart', JSON.stringify(cart)); } catch { setNotice('Your browser cannot save this bag between visits.'); } }, [cart]);
  const items = products.filter(p => cart[p._id]).map(p => ({ ...p, quantity: cart[p._id] }));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const visible = products.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => sort === 'low' ? a.priceCents - b.priceCents : sort === 'high' ? b.priceCents - a.priceCents : 0);
  function quantity(id, value) {
    if (!Number.isInteger(value) || value < 0 || value > 10) return;
    setCart(previous => { const next = { ...previous }; if (value === 0) delete next[id]; else next[id] = value; return next; });
  }
  function add(id) { setCart(previous => ({ ...previous, [id]: Math.min(10, (previous[id] || 0) + 1) })); setNotice('Added to your bag.'); }
  return <><div className="announcement">A little less ordinary. Everyday essentials, thoughtfully chosen.</div><header><button className="brand" onClick={() => setView('shop')}>promptshop<span>®</span></button><nav aria-label="Main navigation"><button className={view === 'shop' ? 'active text-button' : 'text-button'} onClick={() => setView('shop')}>The collection</button><button className="bag-button" onClick={() => setView('bag')}>Bag <span>{count}</span></button></nav></header><main>
    {error ? <div className="empty" role="alert"><h2>We couldn’t load the shop.</h2><p>{error}</p><button onClick={load}>Try again</button></div> : loading ? <p className="empty" role="status">Opening the shop…</p> : view === 'bag' ? <Cart items={items} onQuantity={quantity} onClose={() => setView('shop')} onSuccess={result => { setOrder(result); setCart({}); setView('success'); setNotice(''); }}/> : view === 'success' && order ? <section className="success"><span className="success-icon" aria-hidden="true">✓</span><p className="eyebrow">ALL SET</p><h1>Good things are on the way.</h1><p>Your demo order was saved successfully. No payment was taken and nothing will be shipped.</p><p>Order reference: <code>{order.id}</code></p><p>Total: <strong>{money(order.totalCents)}</strong></p><button onClick={() => setView('shop')}>Back to the collection</button></section> : <>
    <section className="hero"><div><p className="eyebrow">SMALL THINGS. BETTER DAYS.</p><h1>Make room for<br/><em>the everyday.</em></h1><p>Useful objects. A little personality.<br/>Find your new favorites for home, work, and wherever.</p><a className="hero-link" href="#collection">Explore the collection</a></div><div className="hero-art" aria-hidden="true"><span className="hero-circle"></span><span className="hero-mug">☕</span><span className="hero-plant">🪴</span><div className="hero-label">The art of everyday living</div></div></section>
    <section id="collection"><div className="section-title"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Everyday favorites</h2></div><p className="subtle">Made for your kind of day.</p></div><div className="toolbar"><div className="filters" aria-label="Product categories">{['All', 'Desk', 'Carry', 'Home'].map(c => <button key={c} aria-pressed={category === c} className={category === c ? 'selected' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="search-sort"><input aria-label="Search products" placeholder="Search the collection" value={query} onChange={e => setQuery(e.target.value)}/><select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div><p className="result-count" aria-live="polite">{visible.length} products</p><div className="product-grid">{visible.map(product => <ProductCard key={product._id} product={product} onAdd={add} quantity={cart[product._id] || 0}/>)}</div>{!visible.length && <div className="empty"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}</section></>}
    <p className="notice" role="status">{notice}</p></main><footer><span className="brand">promptshop<span>®</span></span><p>A small shop. A big place to learn.</p><span>Demo store · Built with MERN</span></footer></>;
}
