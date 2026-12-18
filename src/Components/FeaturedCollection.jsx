import featuredModel from "../assets/image (4).png";

export default function FeaturedCollection() {
    return (
        <section id="packages" className="container-fluid bg-light py-5">
            <div className="container py-lg-4">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-12 col-lg-6 text-center">
                        <img
                            src={featuredModel}
                            className="img-fluid"
                            alt="Model wearing a flat cap, suspenders, and a tailored suit"
                        />
                    </div>
                    <div className="col-12 col-lg-6">
                        <p className="text-secondary mb-2">Women Collection</p>
                        <h2 className="display-5 mb-4">Peaky Blinders</h2>
                        <h3 className="h6 text-uppercase text-decoration-underline mb-3">Description</h3>
                        <p className="text-secondary mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin aliquam sem.
                        </p>
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                            <span className="text-secondary me-2">Size:</span>
                            <button className="btn btn-dark rounded-pill px-3 py-1" type="button" aria-label="Selected size medium">M</button>
                        </div>
                        <p className="h3 mb-4">$100.00</p>
                        <button className="btn btn-dark px-5 py-3 shadow" type="button">Buy Now</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
