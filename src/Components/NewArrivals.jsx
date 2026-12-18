import shinyDress from "../assets/Images (4).png";
import longDress from "../assets/Images (5).png";
import fullSweater from "../assets/Images (6).png";
import whiteDress from "../assets/Images (9).png";
import colorfulDress from "../assets/Images (8).png";
import whiteShirt from "../assets/Images (7).png";

const products = [
    { name: "Shiny Dress", image: shinyDress },
    { name: "Long Dress", image: longDress },
    { name: "Full Sweater", image: fullSweater },
    { name: "White Dress", image: whiteDress },
    { name: "Colorful Dress", image: colorfulDress },
    { name: "White Shirt", image: whiteShirt },
];

export default function NewArrivals() {
    return (
        <section id="new-arrivals" className="container-fluid py-5">
            <div className="container py-lg-4">
                <div className="text-center mb-5">
                    <h2 className="display-6 mb-3">New Arrivals</h2>
                    <p className="text-secondary mx-auto mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem.
                    </p>
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        <button className="btn btn-light px-4 py-3" type="button">Men’s Fashion</button>
                        <button className="btn btn-dark px-4 py-3" type="button">Women’s Fashion</button>
                        <button className="btn btn-light px-4 py-3" type="button">Women Accessories</button>
                        <button className="btn btn-light px-4 py-3" type="button">Men Accessories</button>
                        <button className="btn btn-light px-4 py-3" type="button">Discount Deals</button>
                    </div>
                </div>
                <div className="row g-4">
                    {products.map((product) => (
                        <div className="col-12 col-sm-6 col-lg-4" key={product.name}>
                            <article className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                                <img src={product.image} className="card-img-top img-fluid" alt={product.name} />
                                <div className="card-body p-3 p-lg-4">
                                    <div className="d-flex justify-content-between align-items-start gap-2">
                                        <div>
                                            <h3 className="h5 mb-1">{product.name}</h3>
                                            <p className="small text-secondary mb-3">Al Karam</p>
                                        </div>
                                        <span className="text-warning fs-5" aria-label="5 out of 5 stars">★★★★★</span>
                                    </div>
                                    <p className="small mb-3">(4.1k) Customer Reviews</p>
                                    <div className="d-flex justify-content-between align-items-center gap-2">
                                        <p className="h5 mb-0">$95.50</p>
                                        <span className="small text-danger">Almost Sold Out</span>
                                    </div>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-5">
                    <button className="btn btn-dark px-5 py-3 shadow" type="button">View More</button>
                </div>
            </div>
        </section>
    );
}
