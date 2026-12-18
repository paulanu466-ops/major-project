import { useMemo, useState } from "react";
import { Link } from "react-router";
import ShopHeader from "../Components/ShopHeader.jsx";
import "../styles/shop-page.css";
import { products } from "../data/products.js";
import collectionBanner from "../assets/slider.png";
import instagramPhotos from "../assets/image (5).png";
import newsletterLeft from "../assets/homepage-newsletter-left.png";
import newsletterRight from "../assets/image 3.png";

const palette = [
    { name: "red", color: "#ff6d61" },
    { name: "orange", color: "#ffad36" },
    { name: "yellow", color: "#ffd64f" },
    { name: "lime", color: "#a9e85e" },
    { name: "green", color: "#6dd67b" },
    { name: "mint", color: "#58e1a6" },
    { name: "cyan", color: "#55dce4" },
    { name: "blue", color: "#58aeef" },
    { name: "indigo", color: "#6b81f4" },
    { name: "purple", color: "#8b69f3" },
    { name: "violet", color: "#bd68ed" },
    { name: "pink", color: "#ec5be0" },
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

function ProductCard({ product }) {
    return (
        <article className="shop-product">
            <div className="shop-product-image">
                <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                </Link>
                <button className="shop-favorite" type="button" aria-label={`Add ${product.name} to wishlist`}>
                    <Icon name="heart" />
                </button>
                <button className="shop-quick-add" type="button">Add to Cart</button>
            </div>
            <div className="shop-product-info">
                <div className="shop-product-name">
                    <Link to={`/product/${product.id}`}>
                        {product.name}
                    </Link>
                </div>
                <div className="shop-product-price">
                    ${product.price.toFixed(2)}
                    {product.oldPrice && <del>${product.oldPrice.toFixed(2)}</del>}
                </div>
                <div className="shop-product-colors" aria-label="Available colors">
                    {product.colors.map((color) => (
                        <span key={color.hex} className="shop-product-swatch" style={{ backgroundColor: color.hex }} />
                    ))}
                </div>
            </div>
        </article>
    );
}

function Benefits() {
    const items = [
        { icon: "☆", title: "High Quality", text: "crafted from top materials" },
        { icon: "♧", title: "Warranty Protection", text: "Over 2 years" },
        { icon: "◇", title: "Free Shipping", text: "Order over 150 $" },
        { icon: "◉", title: "24 / 7 Support", text: "Dedicated support" },
    ];

    return (
        <section className="shop-benefits" aria-label="Shopping benefits">
            <div className="shop-benefits-inner">
                {items.map((item) => (
                    <div className="shop-benefit" key={item.title}>
                        <span className="shop-benefit-icon" aria-hidden="true">{item.icon}</span>
                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default function ShopPage() {
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [sortOrder, setSortOrder] = useState("best-selling");
    const [priceRange, setPriceRange] = useState(null);
    const [subscribed, setSubscribed] = useState(false);

    const visibleProducts = useMemo(() => {
        const filtered = products.filter((product) => {
            const matchesSize = selectedSizes.length === 0 || selectedSizes.some((size) => product.sizes.includes(size));
            const matchesColor = selectedColors.length === 0 || selectedColors.some((color) => product.filterColors.includes(color));
            const matchesPrice = !priceRange || (product.price >= priceRange.min && product.price <= priceRange.max);
            return matchesSize && matchesColor && matchesPrice;
        });

        if (sortOrder === "price-low") return [...filtered].sort((a, b) => a.price - b.price);
        if (sortOrder === "price-high") return [...filtered].sort((a, b) => b.price - a.price);
        if (sortOrder === "alphabetical") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        return filtered;
    }, [priceRange, selectedColors, selectedSizes, sortOrder]);

    function toggleSelection(value, selected, setSelected) {
        setSelected(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
    }

    function handleSubscribe(event) {
        event.preventDefault();
        setSubscribed(true);
    }

    return (
        <div className="shop-page">
            <ShopHeader activePage="shop" />

            <main>
                <section className="shop-title">
                    <h1>Fashion</h1>
                    <div className="shop-breadcrumb"><Link to="/">Home</Link><span>/</span><span>Fashion</span></div>
                </section>

                <section className="shop-catalog" id="products">
                    <aside className="shop-filters" aria-label="Product filters">
                        <h2>Filters</h2>
                        <div className="shop-filter-group">
                            <h3>Size</h3>
                            <div className="shop-size-options">
                                {["S", "M", "L", "XL"].map((size) => (
                                    <button
                                        className={selectedSizes.includes(size) ? "selected" : ""}
                                        type="button"
                                        key={size}
                                        aria-pressed={selectedSizes.includes(size)}
                                        onClick={() => toggleSelection(size, selectedSizes, setSelectedSizes)}
                                    >{size}</button>
                                ))}
                            </div>
                        </div>
                        <div className="shop-filter-group">
                            <h3>Colors</h3>
                            <div className="shop-color-options">
                                {palette.map((color) => (
                                    <button
                                        key={color.name}
                                        className={selectedColors.includes(color.name) ? "selected" : ""}
                                        style={{ backgroundColor: color.color }}
                                        type="button"
                                        aria-label={`Filter by ${color.name} color`}
                                        aria-pressed={selectedColors.includes(color.name)}
                                        onClick={() => toggleSelection(color.name, selectedColors, setSelectedColors)}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="shop-filter-group">
                            <h3>Prices</h3>
                            <div className="shop-price-options">
                                {[
                                    { label: "$0–$50", min: 0, max: 50 },
                                    { label: "$50–$100", min: 50, max: 100 },
                                    { label: "$100–$150", min: 100, max: 150 },
                                    { label: "$150–$200", min: 150, max: 200 },
                                    { label: "$200–$300", min: 200, max: 300 },
                                    { label: "$300–$400", min: 300, max: 400 },
                                ].map((range) => (
                                    <button className={priceRange?.label === range.label ? "selected" : ""} type="button" key={range.label} onClick={() => setPriceRange(priceRange?.label === range.label ? null : range)}>{range.label}</button>
                                ))}
                            </div>
                        </div>
                        <details className="shop-filter-group shop-filter-details" open>
                            <summary>Brands</summary>
                            <div className="shop-filter-links">
                                {["Minimog", "Retrole", "Brook", "Learts", "Vagabond", "Abby"].map((brand) => <button key={brand} type="button">{brand}</button>)}
                            </div>
                        </details>
                        <details className="shop-filter-group shop-filter-details" open>
                            <summary>Collections</summary>
                            <div className="shop-collection-links">
                                {["All products", "Best sellers", "New arrivals", "Accessories"].map((collection) => <button key={collection} type="button">{collection}</button>)}
                            </div>
                        </details>
                        <div className="shop-filter-group">
                            <h3>Tags</h3>
                            <div className="shop-tag-list">
                                {["Fashion", "Hats", "Sandals", "Eel", "Bags", "Sneaker", "Denim", "Minimog", "Vagabond", "Sunglasses", "Beachwear"].map((tag) => <button key={tag} type="button">{tag}</button>)}
                            </div>
                        </div>
                    </aside>

                    <div className="shop-results">
                        <div className="shop-toolbar">
                            <label className="shop-sort">
                                <span className="visually-hidden">Sort products</span>
                                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                                    <option value="best-selling">Best selling</option>
                                    <option value="price-low">Price: low to high</option>
                                    <option value="price-high">Price: high to low</option>
                                    <option value="alphabetical">Alphabetical</option>
                                </select>
                            </label>
                            <div className="shop-view-options" aria-label="Product view">
                                <button className="active" type="button" aria-label="Three column grid"><span className="grid-icon" /></button>
                                <button type="button" aria-label="Two column grid"><span className="grid-icon two" /></button>
                                <button type="button" aria-label="List view"><span className="list-icon" /></button>
                                <button type="button" aria-label="Compact view"><span className="grid-icon compact" /></button>
                            </div>
                        </div>
                        <div className="shop-product-grid">
                            {visibleProducts.length ? visibleProducts.map((product) => <ProductCard key={product.name} product={product} />) : (
                                <p className="shop-no-results">No products match these filters. Try changing your selection.</p>
                            )}
                        </div>
                        <nav className="shop-pagination" aria-label="Pagination">
                            <button className="current" type="button" aria-current="page">1</button>
                            <button type="button">2</button>
                            <button type="button">3</button>
                            <button type="button" aria-label="Next page">›</button>
                        </nav>
                    </div>
                </section>

                <section className="shop-collection" id="collection" aria-label="Peaky Blinders collection">
                    <img src={collectionBanner} alt="Peaky Blinders collection featuring a classic cap, suspenders and Hugo Boss tailoring" />
                </section>

                <Benefits />

                <section className="shop-instagram">
                    <div className="shop-section-heading">
                        <h2>Follow Us On Instagram</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.</p>
                    </div>
                    <img src={instagramPhotos} alt="FASCO fashion inspiration from Instagram" />
                </section>

                <section className="shop-newsletter">
                    <img className="shop-newsletter-model shop-newsletter-model-left" src={newsletterLeft} alt="Model wearing a mustard coat" />
                    <div className="shop-newsletter-content">
                        <h2>Subscribe To Our Newsletter</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.</p>
                        <form onSubmit={handleSubscribe}>
                            <label className="visually-hidden" htmlFor="shop-newsletter-email">Email address</label>
                            <input id="shop-newsletter-email" type="email" placeholder="Enter your email address" required />
                            <button type="submit">{subscribed ? "Thank You" : "Subscribe Now"}</button>
                        </form>
                        {subscribed && <p className="shop-subscribe-note" role="status">Thanks for your interest. Newsletter signup is not connected yet.</p>}
                    </div>
                    <img className="shop-newsletter-model shop-newsletter-model-right" src={newsletterRight} alt="Model wearing a grey blazer and white trousers" />
                </section>
            </main>

            <footer className="shop-footer">
                <div className="shop-footer-inner">
                    <Link className="shop-logo" to="/">FASCO</Link>
                    <nav aria-label="Footer navigation">
                        <Link to="/">Home</Link>
                        <Link to="/shop">Shop</Link>
                        <a href="#products">Products</a>
                        <a href="#collection">Pages <span aria-hidden="true">⌄</span></a>
                    </nav>
                </div>
                <p>Copyright © 2022 FASCO. All Rights Reserved.</p>
            </footer>
        </div>
    );
}
