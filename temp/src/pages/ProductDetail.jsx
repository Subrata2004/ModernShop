import { motion } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { mockProducts } from '../data/mockProducts';
import useCartStore from '../store/useCartStore';
import Button from '../components/Button';
import confetti from 'canvas-confetti';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const addToCart = useCartStore(state => state.addToCart);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6 text-sm text-gray-600"
      >
        <Link to="/" className="hover:text-primary">Home</Link>
        {' > '}
        <Link to="/shop" className="hover:text-primary">Shop</Link>
        {' > '}
        <span className="text-gray-900">{product.name}</span>
      </motion.div>

      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <motion.div
            className="relative overflow-hidden rounded-2xl shadow-xl cursor-zoom-in"
            onClick={() => setIsZoomed(!isZoomed)}
            whileHover={{ scale: 1.02 }}
          >
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-auto"
              animate={{ scale: isZoomed ? 1.5 : 1 }}
              transition={{ duration: 0.3 }}
            />
            {isZoomed && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-white text-sm">Click to zoom out</span>
              </div>
            )}
          </motion.div>
          
          {product.featured && (
            <motion.div
              initial={{ rotate: -45, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              className="absolute top-4 right-4 bg-secondary text-gray-900 px-4 py-2 rounded-full font-bold shadow-lg"
            >
              ⭐ Featured
            </motion.div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 text-gray-800"
          >
            {product.name}
          </motion.h1>

          <div className="flex items-center mb-6">
            <div className="flex items-center mr-4">
              <span className="text-yellow-500 text-xl">⭐</span>
              <span className="ml-2 text-lg font-semibold">{product.rating}</span>
            </div>
            <div className="text-gray-600">
              <span className={product.stock > 10 ? 'text-green-600' : 'text-orange-600'}>
                {product.stock > 10 ? '✓ In Stock' : `⚠️ Only ${product.stock} left`}
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-5xl font-bold text-primary">
              ${product.price}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </motion.div>

          {/* Quantity Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <label className="block text-sm font-semibold mb-2">Quantity</label>
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition-colors"
              >
                -
              </motion.button>
              <span className="text-xl font-semibold w-12 text-center">
                {quantity}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-10 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition-colors"
              >
                +
              </motion.button>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex space-x-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1"
            >
              <Button
                onClick={handleAddToCart}
                variant="primary"
                className="w-full py-4 text-lg"
              >
                🛒 Add to Cart
              </Button>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-gray-200 rounded-lg flex items-center justify-center text-2xl hover:bg-red-100 transition-colors"
            >
              ❤️
            </motion.button>
          </motion.div>

          {/* Category Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6"
          >
            <span className="inline-block bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              Category: {product.category}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-8 text-gray-800">
            Related Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct, index) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProductDetail;
