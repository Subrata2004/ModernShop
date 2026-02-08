import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import Button from '../components/Button';
import confetti from 'canvas-confetti';

const Checkout = () => {
  const navigate = useNavigate();
  const cart = useCartStore(state => state.cart);
  const getCartTotal = useCartStore(state => state.getCartTotal);
  const clearCart = useCartStore(state => state.clearCart);

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const [focusedField, setFocusedField] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
      
      // Trigger confetti
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
    }, 2000);
  };

  if (cart.length === 0 && !orderComplete) {
    navigate('/cart');
    return null;
  }

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ type: 'spring', duration: 1 }}
            className="text-8xl mb-6"
          >
            ✅
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold mb-4 text-gray-800"
          >
            Order Complete!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8"
          >
            Thank you for your purchase! Your order has been successfully placed.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-lg mb-8"
          >
            <p className="text-gray-700 mb-2">
              Order confirmation has been sent to your email.
            </p>
            <p className="text-gray-600 text-sm">
              Order Number: <strong>#{Math.random().toString(36).substr(2, 9).toUpperCase()}</strong>
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button onClick={() => navigate('/')} variant="primary" className="mr-4">
              Back to Home
            </Button>
            <Button onClick={() => navigate('/shop')} variant="outline">
              Continue Shopping
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const total = getCartTotal();
  const finalTotal = (total * 1.1).toFixed(2);

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8 text-gray-800"
      >
        Checkout
      </motion.h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 mb-6"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Contact Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div
                  animate={{
                    scale: focusedField === 'firstName' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('firstName')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === 'lastName' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('lastName')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === 'email' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === 'phone' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6 mb-6"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <motion.div
                  animate={{
                    scale: focusedField === 'address' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('address')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
                <div className="grid md:grid-cols-3 gap-4">
                  <motion.div
                    animate={{
                      scale: focusedField === 'city' ? 1.02 : 1,
                    }}
                  >
                    <label className="block text-sm font-semibold mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('city')}
                      onBlur={() => setFocusedField('')}
                      required
                      className="input-field"
                    />
                  </motion.div>
                  <motion.div
                    animate={{
                      scale: focusedField === 'state' ? 1.02 : 1,
                    }}
                  >
                    <label className="block text-sm font-semibold mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('state')}
                      onBlur={() => setFocusedField('')}
                      required
                      className="input-field"
                    />
                  </motion.div>
                  <motion.div
                    animate={{
                      scale: focusedField === 'zipCode' ? 1.02 : 1,
                    }}
                  >
                    <label className="block text-sm font-semibold mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('zipCode')}
                      onBlur={() => setFocusedField('')}
                      required
                      className="input-field"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Payment Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-6 mb-6"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Payment Information
              </h2>
              <div className="space-y-4">
                <motion.div
                  animate={{
                    scale: focusedField === 'cardNumber' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('cardNumber')}
                    onBlur={() => setFocusedField('')}
                    placeholder="1234 5678 9012 3456"
                    required
                    className="input-field"
                  />
                </motion.div>
                <motion.div
                  animate={{
                    scale: focusedField === 'cardName' ? 1.02 : 1,
                  }}
                >
                  <label className="block text-sm font-semibold mb-2">
                    Name on Card *
                  </label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('cardName')}
                    onBlur={() => setFocusedField('')}
                    required
                    className="input-field"
                  />
                </motion.div>
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    animate={{
                      scale: focusedField === 'expiryDate' ? 1.02 : 1,
                    }}
                  >
                    <label className="block text-sm font-semibold mb-2">
                      Expiry Date *
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('expiryDate')}
                      onBlur={() => setFocusedField('')}
                      placeholder="MM/YY"
                      required
                      className="input-field"
                    />
                  </motion.div>
                  <motion.div
                    animate={{
                      scale: focusedField === 'cvv' ? 1.02 : 1,
                    }}
                  >
                    <label className="block text-sm font-semibold mb-2">
                      CVV *
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('cvv')}
                      onBlur={() => setFocusedField('')}
                      placeholder="123"
                      required
                      maxLength="3"
                      className="input-field"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                type="submit"
                variant="primary"
                className="w-full py-4 text-lg"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="inline-block mr-2"
                    >
                      ⏳
                    </motion.span>
                    Processing...
                  </span>
                ) : (
                  `Place Order - $${finalTotal}`
                )}
              </Button>
            </motion.div>
          </form>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="card p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-gray-800">
                      {item.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Qty: {item.quantity} × ${item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span className="font-semibold">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping:</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax:</span>
                <span className="font-semibold">${(total * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-xl font-bold text-gray-800">
                  <span>Total:</span>
                  <span className="text-primary">${finalTotal}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
