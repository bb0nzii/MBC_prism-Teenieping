const Header = () => {
    return(
        <>
        <header>
            <div className="row">
                <div className="col">
                    <img src="images/logo.png" alt="logo" className="style-logo" />
                    <nav className="style-nav">
                        <ul>
                            <li><a href="#">Series</a></li>
                            <li><a href="#">Movies</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">SNS</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
        </>
    )
}

export default Header;