import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockProducts, categories } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = mockProducts.filter(p => p.featured);

  // Auto-rotate carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Carousel Section */}
      <section className="relative h-[600px] overflow-hidden bg-gradient-to-r from-blue-500 to-blue-700">
        {featuredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentSlide === index ? 1 : 0,
              scale: currentSlide === index ? 1 : 1.1,
            }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
            style={{ pointerEvents: currentSlide === index ? 'auto' : 'none' }}
          >
            <div className="container mx-auto px-4 h-full flex items-center">
              <div className="grid md:grid-cols-2 gap-8 items-center w-full">
                {/* Text Content */}
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{
                    x: currentSlide === index ? 0 : -100,
                    opacity: currentSlide === index ? 1 : 0,
                  }}
                  transition={{ delay: 0.2 }}
                  className="text-white"
                >
                  <motion.h1
                    className="text-5xl md:text-6xl font-bold mb-6"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {product.name}
                  </motion.h1>
                  <p className="text-xl mb-8 text-blue-100">
                    {product.description}
                  </p>
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl font-bold text-secondary">
                      ${product.price}
                    </span>
                    <Link to={`/product/${product.id}`}>
                      <Button variant="secondary">
                        Shop Now →
                      </Button>
                    </Link>
                  </div>
                </motion.div>

                {/* Product Image */}
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{
                    x: currentSlide === index ? 0 : 100,
                    opacity: currentSlide === index ? 1 : 0,
                  }}
                  transition={{ delay: 0.3 }}
                  className="hidden md:block"
                >
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {featuredProducts.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'bg-secondary w-8'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Shop by Category
          </h2>
          <p className="text-gray-600">
            Explore our wide range of products
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16">
          {categories.slice(1).map((category, index) => (
            <Link key={category.id} to={`/shop?category=${category.id}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="card p-6 text-center cursor-pointer"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-800">{category.name}</h3>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Featured Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Featured Products
          </h2>
          <p className="text-gray-600">
            Check out our handpicked selection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mockProducts.slice(0, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/shop">
            <Button variant="primary">
              View All Products →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
