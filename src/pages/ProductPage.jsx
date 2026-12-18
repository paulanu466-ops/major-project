import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { products } from "../data/products.js";
import ShopHeader from "../Components/ShopHeader.jsx";
import BenefitsBar from "../Components/BenefitsBar.jsx";
import FeaturedCollection from "../Components/FeaturedCollection.jsx";
import NewsletterSection from "../Components/NewsletterSection.jsx";
import SiteFooter from "../Components/SiteFooter.jsx";
import { useCart } from "../context/useCart.js";
import "../styles/shop-page.css";
import "../styles/product-page.css";
import paymentOptions from "../assets/Payment Options.png";
import countdown from "../assets/timer.png";
import pinkShirt from "../assets/div.sf-prod-media.png";
import redJacket from "../assets/div.sf-prod-media2.png";
import denimPortrait from "../assets/responsive-image.png";
import denimBack from "../assets/responsive-image2.png";
import denimFull from "../assets/responsive-image3.png";
import blackShirt from "../assets/responsive-image4.png";
import blackPortrait from "../assets/35e.jpg.png";

const productThumbnails = [
    pinkShirt,
    redJacket,
    denimPortrait,
    denimBack,
    denimFull,
    blackShirt,
    blackPortrait,
];

function Icon({ name }) {
    const paths = {
        search: <><circle cx="10.8" cy="10.8" r="5.8" /><path d="m15.2 15.2 4 4" /></>,
        user: <><circle cx="12" cy="8" r="3.3" /><path d="M5.5 20c.5-3.3 2.8-5.3 6.5-5.3s6 2 6.5 5.3" /></>,
        heart: <path d="M20.2 8.7c0 4-8.2 10-8.2 10s-8.2-6-8.2-10a4.2 4.2 0 0 1 8.2-1.3 4.2 4.2 0 0 1 8.2 1.3Z" />,
        bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
        menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    };

    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {paths[name]}
        </svg>
    );
}

function ProductDetails({ product, onAddToCart }) {
    const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
    const [selectedColor, setSelectedColor] = useState(product.colors[0]?.hex ?? "");
    const [quantity, setQuantity] = useState(1);
    const [wishlisted, setWishlisted] = useState(false);
    const chosenColor = product.colors.find((color) => color.hex === selectedColor) ?? product.colors[0];
    const discount = product.oldPrice
        ? Math.round((1 - product.price / product.oldPrice) * 100)
        : 0;
    const stockPercentage = Math.min(100, Math.max(12, (product.stock / 15) * 100));

    function addToCart() {
        onAddToCart({ product, quantity, size: selectedSize, color: chosenColor });
    }

    return (
        <section className="product-detail" id="product-details" aria-labelledby="product-name">
            <div className="product-gallery has-thumbnails">
                <div className="product-thumbnails" aria-hidden="true">
                    {productThumbnails.map((image) => (
                        <img src={image} alt="" key={image} />
                    ))}
                </div>
                <div className="product-main-image">
                    <img src={product.image} alt={product.name} />
                </div>
            </div>

            <div className="product-information">
                <p className="product-category">{product.category}</p>
                <div className="product-title-row">
                    <h1 id="product-name">{product.name}</h1>
                    <button
                        className={`product-wishlist${wishlisted ? " is-selected" : ""}`}
                        type="button"
                        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                        aria-pressed={wishlisted}
                        onClick={() => setWishlisted(!wishlisted)}
                    >
                        <Icon name="heart" />
                    </button>
                </div>

                <div className="product-rating" aria-label={`${product.rating} out of 5 stars, ${product.reviewCount} reviews`}>
                    <span aria-hidden="true">★★★★★</span>
                    <span>{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
                </div>

                <div className="product-price-row">
                    <span className="product-current-price">${product.price.toFixed(2)}</span>
                    {product.oldPrice && <del>${product.oldPrice.toFixed(2)}</del>}
                    {discount > 0 && <span className="product-sale-badge">SAVE {discount}%</span>}
                </div>

                <p className="product-description">{product.description}</p>

                <div className="product-viewers">
                    <span aria-hidden="true">◉</span>
                    <span>{product.reviewCount} people are viewing this right now</span>
                </div>

                {product.oldPrice && (
                    <div className="product-sale-timer">
                        <span>Hurry up! Sale ends in:</span>
                        <strong>00 : 05 : 59 : 47</strong>
                    </div>
                )}

                <div className="product-stock">
                    <p>Only <strong>{product.stock}</strong> left in stock!</p>
                    <div className="product-stock-track" role="progressbar" aria-label="Stock remaining" aria-valuenow={product.stock} aria-valuemin="0" aria-valuemax="15">
                        <span style={{ width: `${stockPercentage}%` }} />
                    </div>
                </div>

                <fieldset className="product-option">
                    <legend>Size: <span>{selectedSize || "Select a size"}</span></legend>
                    <div className="product-size-options">
                        {product.sizes.map((size) => (
                            <button
                                className={selectedSize === size ? "is-selected" : ""}
                                key={size}
                                type="button"
                                aria-pressed={selectedSize === size}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </fieldset>

                {product.colors.length > 0 && (
                    <fieldset className="product-option product-color-option">
                        <legend>Color: <span>{chosenColor?.name}</span></legend>
                        <div className="product-color-options">
                            {product.colors.map((color) => (
                                <button
                                    className={selectedColor === color.hex ? "is-selected" : ""}
                                    key={color.hex}
                                    type="button"
                                    aria-label={color.name}
                                    aria-pressed={selectedColor === color.hex}
                                    onClick={() => setSelectedColor(color.hex)}
                                >
                                    <span style={{ backgroundColor: color.hex }} />
                                </button>
                            ))}
                        </div>
                    </fieldset>
                )}

                <div className="product-purchase-row">
                    <div className="product-quantity" aria-label="Quantity">
                        <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                        <output aria-live="polite">{quantity}</output>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button>
                    </div>
                    <button className="product-add-button" type="button" onClick={addToCart}>Add to cart</button>
                </div>
                <button className="product-buy-button" type="button" onClick={addToCart}>Buy it now</button>

                <div className="product-service-notes">
                    <p><span aria-hidden="true">▧</span> Estimated delivery: 3–5 business days</p>
                    <p><span aria-hidden="true">□</span> Free shipping &amp; returns on orders over $75</p>
                </div>
                <div className="product-payment">
                    <img src={paymentOptions} alt="Accepted payment methods. Guarantee safe and secure checkout." />
                </div>
            </div>
        </section>
    );
}

function MiniCart({ isOpen, items, giftWrap, onGiftWrapChange, onClose, onQuantityChange }) {
    if (!isOpen) return null;

    const itemSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const subtotal = itemSubtotal + (giftWrap && items.length > 0 ? 10 : 0);
    const shippingThreshold = 150;
    const amountToFreeShipping = Math.max(0, shippingThreshold - itemSubtotal);

    return (
        <div className="mini-cart-layer">
            <button className="mini-cart-backdrop" type="button" aria-label="Close shopping cart" onClick={onClose} />
            <aside className="mini-cart-drawer" role="dialog" aria-modal="true" aria-labelledby="mini-cart-title">
                <header className="mini-cart-header">
                    <h2 id="mini-cart-title">Shopping Cart</h2>
                    <button type="button" aria-label="Close shopping cart" onClick={onClose}>×</button>
                </header>

                <p className="mini-cart-shipping">
                    {amountToFreeShipping > 0
                        ? <>Buy <strong>${amountToFreeShipping.toFixed(2)}</strong> more and get <strong>Free Shipping</strong></>
                        : <><strong>Free Shipping</strong> unlocked on your order</>}
                </p>

                <div className="mini-cart-items">
                    {items.length === 0 ? (
                        <p className="mini-cart-empty">Your cart is empty.</p>
                    ) : items.map((item) => (
                        <article className="mini-cart-item" key={item.key}>
                            <img src={item.product.image} alt={item.product.name} />
                            <div className="mini-cart-item-details">
                                <h3>{item.product.name}</h3>
                                <p className="mini-cart-variant">Size: {item.size} <span aria-hidden="true">·</span> Color: {item.color?.name ?? "Default"}</p>
                                <p className="mini-cart-item-price">${item.product.price.toFixed(2)}</p>
                                <div className="mini-cart-quantity" aria-label={`Quantity for ${item.product.name}`}>
                                    <button
                                        type="button"
                                        aria-label={`Decrease ${item.product.name} quantity`}
                                        disabled={item.quantity <= 1}
                                        onClick={() => onQuantityChange(item.key, item.quantity - 1)}
                                    >−</button>
                                    <output aria-live="polite">{String(item.quantity).padStart(2, "0")}</output>
                                    <button
                                        type="button"
                                        aria-label={`Increase ${item.product.name} quantity`}
                                        onClick={() => onQuantityChange(item.key, item.quantity + 1)}
                                    >+</button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mini-cart-footer">
                    <label className="mini-cart-gift-wrap">
                        <input type="checkbox" checked={giftWrap} disabled={items.length === 0} onChange={(event) => onGiftWrapChange(event.target.checked)} />
                        <span>For <strong>$10.00</strong> Please Wrap The Product</span>
                    </label>
                    <div className="mini-cart-subtotal">
                        <span>Subtotal</span>
                        <strong>${subtotal.toFixed(2)}</strong>
                    </div>
                    {items.length === 0
                        ? <button className="mini-cart-checkout" type="button" disabled>Checkout</button>
                        : <Link className="mini-cart-checkout" to="/checkout" onClick={onClose}>Checkout</Link>}
                    <Link className="mini-cart-view-cart" to="/cart" onClick={onClose}>View Cart</Link>
                </div>
            </aside>
        </div>
    );
}

function Recommendations({ currentProduct }) {
    const suggestions = products.filter((product) => product.id !== currentProduct.id).slice(0, 3);

    return (
        <section className="product-recommendations" aria-labelledby="recommendations-title">
            <div className="product-recommendation-copy">
                <h2 id="recommendations-title">People Also Loved</h2>
                <p>Discover more pieces selected to complement your style.</p>
                <Link to="/shop" className="product-recommendation-button">Shop all</Link>
                <img className="product-countdown" src={countdown} alt="Limited-time collection countdown" />
            </div>
            <div className="product-recommendation-cards">
                {suggestions.map((product) => (
                    <Link className="product-recommendation-card" to={`/product/${product.id}`} key={product.id}>
                        <img src={product.image} alt={product.name} />
                        <span>{product.name}</span>
                        <strong>${product.price.toFixed(2)}</strong>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default function ProductPage() {
    const { id } = useParams();
    const product = products.find((item) => item.id === id);
    const [cartOpen, setCartOpen] = useState(false);
    const {
        items: cartItems,
        giftWrap,
        setGiftWrap,
        addItem,
        updateQuantity,
    } = useCart();

    useEffect(() => {
        if (!cartOpen) return undefined;

        const previousOverflow = document.body.style.overflow;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setCartOpen(false);
        };

        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [cartOpen]);

    function handleAddToCart(item) {
        addItem(item);
        setCartOpen(true);
    }

    if (!product) {
        return (
            <div className="shop-page product-page" id="top">
                <ShopHeader activePage="product" />
                <main className="product-not-found">
                    <h1>Product not found</h1>
                    <p>We couldn&apos;t find that item in the collection.</p>
                    <Link to="/shop">Back to the shop</Link>
                </main>
                <SiteFooter />
                <MiniCart isOpen={cartOpen} items={cartItems} giftWrap={giftWrap} onGiftWrapChange={setGiftWrap} onClose={() => setCartOpen(false)} onQuantityChange={updateQuantity} />
            </div>
        );
    }

    return (
        <div className="shop-page product-page" id="top">
            <ShopHeader activePage="product" />
            <main>
                <ProductDetails key={product.id} product={product} onAddToCart={handleAddToCart} />
                <section id="collection" aria-label="Featured collection">
                    <FeaturedCollection />
                </section>
                <div className="product-benefits-strip">
                    <BenefitsBar />
                </div>
                <Recommendations currentProduct={product} />
                <NewsletterSection />
            </main>
            <SiteFooter />
            <MiniCart isOpen={cartOpen} items={cartItems} giftWrap={giftWrap} onGiftWrapChange={setGiftWrap} onClose={() => setCartOpen(false)} onQuantityChange={updateQuantity} />
        </div>
    );
}
