import { useState } from "react";
import { Link } from "react-router";
import NewsletterSection from "../Components/NewsletterSection.jsx";
import ShopHeader from "../Components/ShopHeader.jsx";
import SiteFooter from "../Components/SiteFooter.jsx";
import { useCart } from "../context/useCart.js";
import "../styles/shop-page.css";
import "../styles/checkout-page.css";

function currency(amount) {
    return `$${amount.toFixed(2)}`;
}

export default function CheckoutPage() {
    const { items, itemSubtotal, giftWrap } = useCart();
    const [discountCode, setDiscountCode] = useState("");
    const [discountApplied, setDiscountApplied] = useState(false);
    const [discountMessage, setDiscountMessage] = useState("");
    const [paymentMessage, setPaymentMessage] = useState("");
    const giftWrapTotal = giftWrap && items.length > 0 ? 10 : 0;
    const discount = discountApplied ? itemSubtotal * 0.1 : 0;
    const shipping = itemSubtotal >= 150 ? 0 : 40;
    const total = itemSubtotal + giftWrapTotal - discount + shipping;

    function applyDiscount(event) {
        event.preventDefault();
        const validCode = discountCode.trim().toUpperCase() === "FASCO10";
        setDiscountApplied(validCode);
        setDiscountMessage(validCode ? "FASCO10 applied — 10% off." : "That discount code isn’t valid.");
    }

    function submitPayment(event) {
        event.preventDefault();
        setPaymentMessage("This demo checkout is not connected to a payment processor. No payment was made.");
    }

    return (
        <div className="shop-page checkout-page" id="top">
            <ShopHeader activePage="checkout" />
            <main>
                <h1 className="checkout-title">FASCO Demo Checkout</h1>

                {items.length > 0 ? (
                    <div className="checkout-layout">
                        <form className="checkout-form" onSubmit={submitPayment}>
                            <section className="checkout-section" aria-labelledby="checkout-contact-title">
                                <div className="checkout-section-heading">
                                    <h2 id="checkout-contact-title">Contact</h2>
                                    <p>Have an account? <Link to="/signin">Create Account</Link></p>
                                </div>
                                <label className="visually-hidden" htmlFor="checkout-email">Email address</label>
                                <input
                                    className="checkout-input"
                                    id="checkout-email"
                                    type="email"
                                    placeholder="Email Address"
                                    autoComplete="email"
                                    required
                                />
                            </section>

                            <section className="checkout-section" aria-labelledby="checkout-delivery-title">
                                <h2 id="checkout-delivery-title">Delivery</h2>
                                <label className="visually-hidden" htmlFor="checkout-country">Country / Region</label>
                                <select className="checkout-input" id="checkout-country" autoComplete="country-name" defaultValue="" required>
                                    <option value="" disabled>Country / Region</option>
                                    <option>United States</option>
                                    <option>Canada</option>
                                    <option>United Kingdom</option>
                                    <option>Nigeria</option>
                                    <option>Australia</option>
                                </select>
                                <div className="checkout-input-row">
                                    <label className="visually-hidden" htmlFor="checkout-first-name">First name</label>
                                    <input className="checkout-input" id="checkout-first-name" type="text" placeholder="First Name" autoComplete="given-name" required />
                                    <label className="visually-hidden" htmlFor="checkout-last-name">Last name</label>
                                    <input className="checkout-input" id="checkout-last-name" type="text" placeholder="Last Name" autoComplete="family-name" required />
                                </div>
                                <label className="visually-hidden" htmlFor="checkout-address">Address</label>
                                <input className="checkout-input" id="checkout-address" type="text" placeholder="Address" autoComplete="street-address" required />
                                <div className="checkout-input-row">
                                    <label className="visually-hidden" htmlFor="checkout-city">City</label>
                                    <input className="checkout-input" id="checkout-city" type="text" placeholder="City" autoComplete="address-level2" required />
                                    <label className="visually-hidden" htmlFor="checkout-postal">Postal code</label>
                                    <input className="checkout-input" id="checkout-postal" type="text" placeholder="Postal Code" autoComplete="postal-code" required />
                                </div>
                                <label className="checkout-save-info">
                                    <input type="checkbox" />
                                    <span>Save This Info For Future</span>
                                </label>
                            </section>

                            <section className="checkout-section checkout-payment-section" aria-labelledby="checkout-payment-title">
                                <h2 id="checkout-payment-title">Payment</h2>
                                <div className="checkout-payment-card">
                                    <div className="checkout-payment-method">
                                        <span>Credit Card</span>
                                        <div className="checkout-card-brands" aria-label="Mastercard">
                                            <span />
                                            <span />
                                        </div>
                                    </div>
                                    <label className="visually-hidden" htmlFor="checkout-card-number">Card number</label>
                                    <input
                                        className="checkout-input"
                                        id="checkout-card-number"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="cc-number"
                                        placeholder="Card Number"
                                        maxLength={23}
                                        required
                                    />
                                    <div className="checkout-input-row">
                                        <label className="visually-hidden" htmlFor="checkout-expiry">Expiration date</label>
                                        <input className="checkout-input" id="checkout-expiry" type="text" inputMode="numeric" autoComplete="cc-exp" placeholder="Expiration Date" maxLength={7} required />
                                        <label className="visually-hidden" htmlFor="checkout-security">Security code</label>
                                        <input className="checkout-input" id="checkout-security" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="Security Code" maxLength={4} required />
                                    </div>
                                    <label className="visually-hidden" htmlFor="checkout-cardholder">Cardholder name</label>
                                    <input className="checkout-input" id="checkout-cardholder" type="text" autoComplete="cc-name" placeholder="Card Holder Name" required />
                                    <label className="checkout-save-info">
                                        <input type="checkbox" />
                                        <span>Save This Info For Future</span>
                                    </label>
                                </div>
                            </section>

                            <button className="checkout-pay-button" type="submit">Pay Now</button>
                            {paymentMessage && <p className="checkout-payment-message" role="status">{paymentMessage}</p>}
                            <p className="checkout-copyright">Copyright © 2022 FASCO. All Rights Reserved.</p>
                        </form>

                        <aside className="checkout-order" aria-label="Order summary">
                            <div className="checkout-order-items">
                                {items.map((item) => (
                                    <article className="checkout-order-item" key={item.key}>
                                        <div className="checkout-order-image">
                                            <img src={item.product.image} alt={item.product.name} />
                                            <span>{item.quantity}</span>
                                        </div>
                                        <div className="checkout-order-description">
                                            <h2>{item.product.name}</h2>
                                            <p>{item.color?.name ?? "Default"}{item.size ? ` · Size ${item.size}` : ""}</p>
                                        </div>
                                        <strong>{currency(item.product.price * item.quantity)}</strong>
                                    </article>
                                ))}
                            </div>

                            <form className="checkout-discount-form" onSubmit={applyDiscount}>
                                <label className="visually-hidden" htmlFor="checkout-discount-code">Discount code</label>
                                <input
                                    className="checkout-input"
                                    id="checkout-discount-code"
                                    type="text"
                                    placeholder="Discount code"
                                    value={discountCode}
                                    onChange={(event) => {
                                        setDiscountCode(event.target.value);
                                        setDiscountApplied(false);
                                        setDiscountMessage("");
                                    }}
                                />
                                <button type="submit">Apply</button>
                                {discountMessage && <p className={discountApplied ? "is-success" : ""} role="status">{discountMessage}</p>}
                            </form>

                            <div className="checkout-totals">
                                <div><span>Subtotal</span><strong>{currency(itemSubtotal)}</strong></div>
                                {giftWrapTotal > 0 && <div><span>Gift wrap</span><strong>{currency(giftWrapTotal)}</strong></div>}
                                {discount > 0 && <div><span>Discount</span><strong>−{currency(discount)}</strong></div>}
                                <div><span>Shipping</span><strong>{shipping === 0 ? "Free" : currency(shipping)}</strong></div>
                                <div className="checkout-grand-total"><span>Total</span><strong>{currency(total)}</strong></div>
                            </div>
                        </aside>
                    </div>
                ) : (
                    <section className="checkout-empty">
                        <p>Your cart is empty.</p>
                        <Link to="/shop">Continue Shopping</Link>
                    </section>
                )}

                <NewsletterSection />
            </main>
            <SiteFooter />
        </div>
    );
}
