import { useEffect, useMemo, useState } from 'react';
import type { Product } from "../../types/product";
import { getProducts } from '../../services/api';
import Header from './../../Components/Header/Header';
import ProductCart from './../../Components/Main/ProductCart';

const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [priceSort, setPriceSort] = useState('');
    const [stockSort, setStockSort] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');

    useEffect(() => {
        getProducts().then(setProducts);
    }, []);

    const filteredProducts = useMemo(() =>
        products.filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
        ), [products, search]);
    const sortedProducts = useMemo(() =>
        [...filteredProducts].sort((a, b) => {
            let result = 0;
            if (priceSort === "price-asc") result = a.price - b.price;
            if (priceSort === "price-desc") result = b.price - a.price;
            if (result === 0) {
                if (stockSort === "stock-asc") result = a.stock - b.stock;
                if (stockSort === "stock-desc") result = b.stock - a.stock;
            }
            return result;
        }), [filteredProducts, priceSort, stockSort]);

    const itemsPerPage = 12;
    const totalPages = Math.max(1, Math.ceil(sortedProducts.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);


    const getVisiblePages = (): number[] => {
        const pages: number[] = [];
        const maxVisible = 5;
        let startPage = Math.max(1, safePage - 2);
        const endPage = Math.min(totalPages, startPage + maxVisible - 1);
        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(1, endPage - maxVisible + 1);
        }
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <>
            <Header
                priceSort={priceSort}
                setPriceSort={setPriceSort}
                stockSort={stockSort}
                setStockSort={setStockSort}
                total={filteredProducts.length}
                onSearch={setSearch}
            />
            <div className="products">
                <div className="container">
                    <div className="products__box">
                        {paginatedProducts.map((item) => (
                            <ProductCart key={item.id} product={item} />
                        ))}
                    </div>
                    <div className="pagination">
                        <ul className="pagination__list">
                            <li>
                                <button
                                    onClick={() => setCurrentPage((prev) => prev - 1)}
                                    disabled={safePage === 1}
                                >
                                    Prev
                                </button>
                            </li>
                            {getVisiblePages().map((page) => (
                                <li key={page}>
                                    <button onClick={() => setCurrentPage(page)} 
                                        className={`pagination__item ${currentPage === page ? "active" : ""
                                            }`}>
                                        {page}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <button
                                    onClick={() => setCurrentPage((prev) => prev + 1)}
                                    disabled={safePage === totalPages}
                                >
                                    Next
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Products;