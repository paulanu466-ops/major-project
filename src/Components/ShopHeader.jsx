import { useState } from "react";
import { Link } from "react-router";
import { useCart } from "../context/useCart.js";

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

export default function ShopHeader({ activePage = "" }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { itemCount } = useCart();

    return (
        <header className="shop-header">
            <div className="shop-header-inner">
                <Link className="shop-logo" to="/">FASCO</Link>
                <button
                    className="shop-menu-toggle"
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <Icon name="menu" />
                </button>
                <nav className={`shop-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
                    <Link to="/">Home</Link>
                    <Link className={activePage === "shop" ? "active" : ""} to="/shop">Shop</Link>
                    <Link
                        className={activePage === "product" ? "active" : ""}
                        to={activePage === "product" ? "#product-details" : "/shop#products"}
                    >Products</Link>
                    <Link to={activePage === "product" ? "#collection" : "/#collection"}>Pages <span aria-hidden="true">⌄</span></Link>
                </nav>
                <div className="shop-header-actions">
                    <button type="button" aria-label="Search"><Icon name="search" /></button>
                    <button type="button" aria-label="Account"><Icon name="user" /></button>
                    <button type="button" aria-label="Wishlist"><Icon name="heart" /></button>
                    <Link className="product-cart-button" to="/cart" aria-label={`Shopping bag, ${itemCount} items`} aria-current={activePage === "cart" ? "page" : undefined}>
                        <Icon name="bag" />
                        {itemCount > 0 && <span className="product-cart-count">{itemCount}</span>}
                    </Link>
                </div>
            </div>
        </header>
    );
}
