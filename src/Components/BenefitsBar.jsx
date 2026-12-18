export default function BenefitsBar() {
    return (
        <section className="container-fluid border-bottom py-4 py-lg-5" aria-label="Shopping benefits">
            <div className="container">
                <div className="row g-4 text-center text-lg-start">
                    <div className="col-6 col-lg-3">
                        <span className="fs-2 me-2" aria-hidden="true">☆</span>
                        <span className="h5">High Quality</span>
                        <p className="text-secondary mb-0">crafted from top materials</p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <span className="fs-2 me-2" aria-hidden="true">✥</span>
                        <span className="h5">Warranty Protection</span>
                        <p className="text-secondary mb-0">Over 2 years</p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <span className="fs-2 me-2" aria-hidden="true">□</span>
                        <span className="h5">Free Shipping</span>
                        <p className="text-secondary mb-0">Order over 150 $</p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <span className="fs-2 me-2" aria-hidden="true">◉</span>
                        <span className="h5">24 / 7 Support</span>
                        <p className="text-secondary mb-0">Dedicated support</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
