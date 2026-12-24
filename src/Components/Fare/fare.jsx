export function Fare() {
    return (
        <>

        <section className="py-5 bg-light" id="fleet">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Our Taxi Fleet</h2>
                        <p className="text-muted">Choose from our variety of vehicles for every need</p>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="taxi-card">
                                <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                                    className="taxi-img w-100" alt="Standard Taxi" />
                                <div className="p-4">
                                    <h4>Standard Taxi</h4>
                                    <p className="text-muted">Comfortable 4-seater for everyday travel</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="rating">
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star-half-alt"></i>
                                        </span>
                                        <span className="fw-bold text-red-taxi">$2.50/mile</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="taxi-card">
                                <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                                    className="taxi-img w-100" alt="Premium Taxi" />
                                <div className="p-4">
                                    <h4>Premium Taxi</h4>
                                    <p className="text-muted">Luxury vehicles for special occasions</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="rating">
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                        </span>
                                        <span className="fw-bold text-red-taxi">$4.00/mile</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="taxi-card">
                                <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                                    className="taxi-img w-100" alt="SUV Taxi" />
                                <div className="p-4">
                                    <h4>SUV Taxi</h4>
                                    <p className="text-muted">Spacious 6-seater for groups and families</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="rating">
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="fas fa-star"></i>
                                            <i className="far fa-star"></i>
                                        </span>
                                        <span className="fw-bold text-red-taxi">$3.50/mile</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}
