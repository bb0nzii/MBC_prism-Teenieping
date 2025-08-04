const Body = () => {
    return(
        <>
        <main>
            <div className="row">
                <div className="col">
                    <div className="hero">
                        <h3>SAMG ENTERTAINMENT</h3>
                        <h4>Fairies of Emotion</h4>
                        <h1 className="yangjin">Catch! Teenieping</h1>
                        <a href="#" className="button button1">Read More</a>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col col-md-one-half">
                    <div className="info-box-series">
                        <h2 className="yangjin">Series</h2>
                        <p>Catch! Teenieping: Fairies of Emotion</p>
                        <a href="#" className="button button2">Read More</a>
                    </div>
                </div>
                <div className="col col-md-one-half">
                    <div className="info-box-movies">
                        <h2 className="yangjin">Movies</h2>
                        <p>Heartsping : Teenieping of Love</p>
                        <a href="#" className="button button3">Read More</a>
                    </div>
                </div>
                <div className="col col-md-one-half">
                    <div className="info-box-about">
                        <h2 className="yangjin">About</h2>
                        <p>About SAMG Entertainment</p>
                        <a href="#" className="button button3">Read More</a>
                    </div>
                </div>
                <div className="col col-md-one-half">
                    <div className="info-box-sns">
                        <h2 className="yangjin">SNS</h2>
                        <p>Instagram, Emotion Castle</p>
                        <a href="#" className="button button3">Read More</a>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col col-md-one-half col-lg-one-fourth">
                    <img src="images/gallery-1.jpg" alt="gallery-1.jpg" />
                </div>
                <div className="col col-md-one-half col-lg-one-fourth">
                    <img src="images/gallery-2.jpg" alt="gallery-2.jpg" />
                </div>
                <div className="col col-md-one-half col-lg-one-fourth">
                    <img src="images/gallery-3.jpg" alt="gallery-3.jpg" />
                </div>
                <div className="col col-md-one-half col-lg-one-fourth">
                    <img src="images/gallery-4.jpg" alt="gallery-4.jpg" />
                </div>
            </div>
        </main>
        </>
    )
}

export default Body;