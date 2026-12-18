export default function SiteFooter() {
    return (
        <footer className="container-fluid border-top py-4">
            <div className="container">
                <div className="row align-items-center gy-3">
                    <div className="col-12 col-lg-3 text-center text-lg-start">
                        <a className="navbar-brand fs-3" href="#top">FASCO</a>
                    </div>
                    <div className="col-12 col-lg-9">
                        <nav className="d-flex flex-wrap justify-content-center justify-content-lg-end gap-3 gap-lg-4" aria-label="Footer navigation">
                            <a className="link-dark text-decoration-none" href="#newsletter">Support Center</a>
                            <a className="link-dark text-decoration-none" href="#newsletter">Invoicing</a>
                            <a className="link-dark text-decoration-none" href="#newsletter">Contract</a>
                            <a className="link-dark text-decoration-none" href="#newsletter">Careers</a>
                            <a className="link-dark text-decoration-none" href="#newsletter">Blog</a>
                            <a className="link-dark text-decoration-none" href="#newsletter">FAQ,s</a>
                        </nav>
                    </div>
                    <div className="col-12 text-center">
                        <small className="text-secondary">Copyright © 2022 Xpro. All Rights Reserved.</small>
                    </div>
                </div>
            </div>
        </footer>
    );
}
