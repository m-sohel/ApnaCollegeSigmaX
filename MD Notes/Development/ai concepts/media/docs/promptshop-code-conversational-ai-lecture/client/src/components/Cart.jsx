import React, { useState } from 'react';
import { request, money } from '../api.js';
export default function Cart({ items, onQuantity, onClose, onSuccess }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const subtotal = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 7500 ? 0 : 500;
  async function checkout(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError('');
    const customer = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const order = await request('/orders', { method: 'POST', body: JSON.stringify({ customer, items: items.map(item => ({ productId: item._id, quantity: item.quantity })) }) });
      onSuccess(order);
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <section className="bag" aria-labelledby="bag-heading">
    <div className="section-title"><h2 id="bag-heading">Your bag</h2><button disabled={busy} className="text-button" onClick={onClose}>Continue shopping</button></div>
    {!items.length ? <div className="empty"><p>Your bag is waiting for something good.</p><button onClick={onClose}>Explore the collection</button></div> : <div className="checkout-layout"><div>
      {items.map(item => <article className="bag-item" key={item._id}><div className="mini-art" style={{ background: item.color }} aria-hidden="true">{item.emoji}</div><div><h3>{item.name}</h3><p>{money(item.priceCents)}</p><label>Quantity <input aria-label={`Quantity for ${item.name}`} type="number" min="1" max="10" value={item.quantity} disabled={busy} onChange={e => onQuantity(item._id, Number(e.target.value))}/></label><button disabled={busy} className="text-button remove" onClick={() => onQuantity(item._id, 0)}>Remove</button></div><strong>{money(item.priceCents * item.quantity)}</strong></article>)}
      <p className="subtle">Free shipping on orders of $75 or more. Otherwise $5.</p>
    </div><form className="checkout-form" onSubmit={checkout}><h3>Guest checkout</h3><p className="subtle">Practice store · no payment will be collected.</p><fieldset disabled={busy}><label>Full name<input name="name" autoComplete="name" required maxLength="80"/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength="160"/></label><label>Shipping address<textarea name="address" autoComplete="street-address" required maxLength="500" rows="3"/></label></fieldset><dl><div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div><div><dt>Shipping</dt><dd>{shipping ? money(shipping) : 'Free'}</dd></div><div className="total"><dt>Total</dt><dd>{money(subtotal + shipping)}</dd></div></dl>{error && <p className="error" role="alert">{error}</p>}<button className="primary" disabled={busy}>{busy ? 'Placing order…' : 'Place demo order'}</button><small>Prices are checked again by the server.</small></form></div>}
  </section>;
}
