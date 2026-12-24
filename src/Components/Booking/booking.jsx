export function Booking() {
    return (
        <>

        <section className="hero-section" id="home">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <h1 className="display-4 fw-bold mb-4">Reliable Taxi Services Whenever You Need</h1>
                            <p className="lead mb-5">24/7 taxi services with professional drivers. Book your ride in seconds and
                                enjoy a comfortable journey.</p>
                            <div className="d-flex">
                                <a href="#" className="btn btn-taxi me-3">
                                    <i className="fas fa-download me-2"></i>Download App
                                </a>
                                <a href="#contact" className="btn btn-outline-light">
                                    <i className="fas fa-phone me-2"></i>Call Us
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="booking-card">
                                <h3 className="mb-4">Book Your Ride</h3>
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">Pickup Location</label>
                                        <input type="text" className="form-control" placeholder="Enter pickup address" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Drop Location</label>
                                        <input type="text" className="form-control" placeholder="Enter destination" />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Pickup Date</label>
                                            <input type="date" className="form-control" />
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <label className="form-label">Pickup Time</label>
                                            <input type="time" className="form-control" />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-taxi w-100">Book Now</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
        </>
    )

}
