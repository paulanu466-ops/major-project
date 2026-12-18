import { Link } from "react-router";
import NewsletterSection from "../Components/NewsletterSection.jsx";
import ShopHeader from "../Components/ShopHeader.jsx";
import SiteFooter from "../Components/SiteFooter.jsx";
import { useCart } from "../context/useCart.js";
import "../styles/shop-page.css";
import "../styles/cart-page.css";

export default function CartPage() {
    const { items, giftWrap, setGiftWrap, subtotal, updateQuantity, removeItem } = useCart();

    return (
        <div className="shop-page cart-page" id="top">
            <ShopHeader activePage="cart" />
            <main>
                <section className="cart-title" aria-labelledby="cart-title">
                    <h1 id="cart-title">Shopping Cart</h1>
                    <nav className="cart-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <span aria-hidden="true">›</span>
                        <span aria-current="page">Your Shopping Cart</span>
                    </nav>
                </section>

                {items.length > 0 ? (
                    <section className="cart-content" aria-label="Shopping cart items">
                        <div className="cart-table-wrap">
                            <table className="cart-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Product</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Quantity</th>
                                        <th scope="col">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr key={item.key}>
                                            <td className="cart-product-cell" data-label="Product">
                                                <Link className="cart-product-image" to={`/product/${item.product.id}`}>
                                                    <img src={item.product.image} alt={item.product.name} />
                                                </Link>
                                                <div className="cart-product-description">
                                                    <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                                                    <p>Color: {item.color?.name ?? "Default"}</p>
                                                    <p>Size: {item.size || "One size"}</p>
                                                    <button type="button" onClick={() => removeItem(item.key)}>Remove</button>
                                                </div>
                                            </td>
                                            <td data-label="Price">${item.product.price.toFixed(2)}</td>
                                            <td data-label="Quantity">
                                                <div className="cart-quantity-control" aria-label={`Quantity for ${item.product.name}`}>
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease ${item.product.name} quantity`}
                                                        disabled={item.quantity <= 1}
                                                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                                    >−</button>
                                                    <output aria-live="polite">{String(item.quantity).padStart(2, "0")}</output>
                                                    <button
                                                        type="button"
                                                        aria-label={`Increase ${item.product.name} quantity`}
                                                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                                    >+</button>
                                                </div>
                                            </td>
                                            <td className="cart-line-total" data-label="Total">${(item.product.price * item.quantity).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="cart-summary">
                            <label className="cart-gift-wrap">
                                <input type="checkbox" checked={giftWrap} onChange={(event) => setGiftWrap(event.target.checked)} />
                                <span>For <strong>$10.00</strong> Please Wrap The Product</span>
                            </label>
                            <div className="cart-subtotal">
                                <span>Subtotal</span>
                                <strong>${subtotal.toFixed(2)}</strong>
                            </div>
                            <Link className="cart-checkout-button" to="/checkout">Checkout</Link>
                            <Link className="cart-view-link" to="/cart">View Cart</Link>
                        </div>
                    </section>
                ) : (
                    <section className="cart-empty" aria-live="polite">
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
