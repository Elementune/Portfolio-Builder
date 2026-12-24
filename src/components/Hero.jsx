function Hero() {
    return (
        <section className="hero" aria-label="Portfolio">
            <div className="hero-text">
                <textarea className="hero-title" rows={2} placeholder="add portfolio title" aria-label="portfolio title"/>
                <textarea className="hero-description" rows={2} placeholder="add small description" aria-label="Short description"/>
            </div>
            <div className="hero-info">
                <button type="button" className="info-btn">click to add info</button>
            </div>
        </section>
    )
}

export default Hero