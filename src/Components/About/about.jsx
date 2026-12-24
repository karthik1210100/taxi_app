export function About() {

    return (

         <footer className="footer">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 mb-5 mb-lg-0">
                            <h4 className="text-white mb-4"><i className="fas fa-car me-2"></i>Red Taxi</h4>
                            <p>Reliable, safe, and affordable taxi services for all your transportation needs. Available 24/7
                                throughout the city.</p>
                        </div>
                        <div className="col-md-4 col-lg-2 mb-4 mb-md-0">
                            <h5 className="text-white mb-4">Quick Links</h5>
                            <a href="#" className="footer-link">Home</a>
                            <a href="#services" className="footer-link">Services</a>
                            <a href="#fleet" className="footer-link">Our Fleet</a>
                            <a href="#about" className="footer-link">About Us</a>
                            <a href="#contact" className="footer-link">Contact</a>
                        </div>
                        <div className="col-md-4 col-lg-3 mb-4 mb-md-0">
                            <h5 className="text-white mb-4">Services</h5>
                            <a href="#" className="footer-link">Airport Transfers</a>
                            <a href="#" className="footer-link">City Rides</a>
                            <a href="#" className="footer-link">Corporate Travel</a>
                            <a href="#" className="footer-link">Special Events</a>
                            <a href="#" className="footer-link">Hourly Rental</a>
                        </div>
                        <div className="col-md-4 col-lg-3">
                            <h5 className="text-white mb-4">Newsletter</h5>
                            <p>Subscribe to get updates on offers and promotions</p>
                            <div className="d-flex">
                                <input type="email" className="form-control" placeholder="Your Email" />
                                <button className="btn btn-taxi ms-2">Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <hr className="my-1" />
                    <div className="text-center">
                        <p className="mb-0">&copy; 2023 Red Taxi. All rights reserved.</p>
                    </div>
                </div>
            </footer>

    );
}
