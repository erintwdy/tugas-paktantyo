import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function ProductCard({ product, onAddToCart }) {
    return (
        <div className="card p-0 overflow-hidden group">
            <div className="relative overflow-hidden h-48 bg-muted">
                <img
                    src={product.image || "/placeholder-product.jpg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.stock <= 5 && product.stock > 0 && (
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        Stok Terbatas
                    </span>
                )}
                {product.stock === 0 && (
                    <span className="absolute top-2 right-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full">
                        Habis
                    </span>
                )}
            </div>

            <div className="p-4">
                <div className="mb-2">
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {product.category}
                    </span>
                </div>

                <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-lg mb-2 hover:text-[hsl(var(--primary))] transition-colors">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(product.rating || 0)
                                        ? "text-yellow-400"
                                        : "text-gray-300"
                                    }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                            ({product.rating || 0})
                        </span>
                    </div>
                </div>

                <p className="text-2xl font-bold gradient-text mb-4">
                    Rp {product.price.toLocaleString("id-ID")}
                </p>

                <div className="flex gap-2">
                    <button
                        onClick={() => onAddToCart(product)}
                        disabled={product.stock === 0}
                        className="btn-primary flex-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <svg
                            className="w-4 h-4 inline mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                        </svg>
                        Tambah
                    </button>
                    <Link
                        to={`/product/${product.id}`}
                        className="btn-secondary flex-1 text-sm text-center"
                    >
                        Detail
                    </Link>
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        category: PropTypes.string.isRequired,
        image: PropTypes.string,
        rating: PropTypes.number,
        stock: PropTypes.number,
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
};

export default ProductCard;
