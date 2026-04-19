type HeaderProps = {
    priceSort: string;
    setPriceSort: (value: string) => void;
    stockSort: string;
    setStockSort: (value: string) => void;
    total: number;
    onSearch: (value: string) => void;
};

const Header: React.FC<HeaderProps> = ({
    priceSort,
    setPriceSort,
    stockSort,
    setStockSort,
    total,
    onSearch
}) => {
    return (

        <header className="header">
            <div className="container">
                <div className="header__box">
                    <h1 className="header__logo">Products: {total}</h1>

                    <div className="header__select">
                        <form
                            className="search"
                            onSubmit={(e) => e.preventDefault()}
                        >
                            <div className="search__box">

                                <div className="search__icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeWidth="2"
                                            d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                        />
                                    </svg>
                                </div>

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    onChange={(e) => onSearch(e.target.value)}
                                />

                                <button type="button">Search</button>

                            </div>
                        </form>
                        <select
                            value={priceSort}
                            onChange={(e) => setPriceSort(e.target.value)}
                        >
                            <option value="">Narx bo‘yicha</option>
                            <option value="price-asc">Arzon → Qimmat</option>
                            <option value="price-desc">Qimmat → Arzon</option>
                        </select>
                        <select
                            value={stockSort}
                            onChange={(e) => setStockSort(e.target.value)}
                        >
                            <option value="">Miqdor bo‘yicha</option>
                            <option value="stock-asc">Kam → Ko‘p</option>
                            <option value="stock-desc">Ko‘p → Kam</option>
                        </select>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;