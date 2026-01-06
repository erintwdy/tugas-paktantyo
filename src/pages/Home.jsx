import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products.json";

function Home() {
  const { addToCart } = useContext(CartContext);

  // Get featured products (first 4)
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(var(--secondary))] to-[hsl(var(--accent))] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative section-container py-20 md:py-32">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Selamat Datang di <span className="text-yellow-300">TechStore</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Belanja produk elektronik dan aksesoris berkualitas dengan harga terbaik.
              Mudah, cepat, dan terpercaya.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-white text-[hsl(var(--primary))] px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Belanja Sekarang
              </Link>
              <Link
                to="/products"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300"
              >
                Lihat Produk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 animate-slide-up">
            <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--secondary))] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">Produk Berkualitas</h3>
            <p className="text-muted-foreground">Semua produk dijamin original dan berkualitas tinggi</p>
          </div>

          <div className="text-center p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--secondary))] to-[hsl(var(--accent))] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">Pengiriman Cepat</h3>
            <p className="text-muted-foreground">Pengiriman express ke seluruh Indonesia</p>
          </div>

          <div className="text-center p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(var(--primary))] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">Harga Terbaik</h3>
            <p className="text-muted-foreground">Harga kompetitif dengan berbagai promo menarik</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-container bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Produk Unggulan</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Pilihan terbaik untuk kebutuhan teknologi Anda
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="card p-0 overflow-hidden group animate-scale-in">
              <div className="relative overflow-hidden h-48 bg-muted">
                <img
                  src={product.image || "/placeholder-product.jpg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {product.category}
                </span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-lg mt-2 mb-2 hover:text-[hsl(var(--primary))] transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-2xl font-bold gradient-text mb-4">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="btn-primary w-full text-sm"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/products" className="btn-secondary inline-block">
            Lihat Semua Produk
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Kategori Populer</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Elektronik", "Aksesoris", "Audio", "Gaming"].map((category) => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className="card p-8 text-center group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--secondary))] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg">{category}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
