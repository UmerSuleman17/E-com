const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get user's cart
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.userId })
      .populate('items.product', 'name price images brand countInStock specifications');

    if (!cart) {
      // Create empty cart if doesn't exist
      cart = new Cart({ user: req.userId, items: [] });
      await cart.save();
    }

    res.json({
      success: true,
      data: {
        cart: {
          items: cart.items,
          subtotal: cart.subtotal,
          itemCount: cart.itemCount
        }
      }
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Validate product exists and has stock
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (!product.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Product is not available'
      });
    }

    if (product.countInStock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.countInStock} items available in stock`
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      cart = new Cart({ user: req.userId, items: [] });
    }

    // Add item to cart
    cart.addItem(product, quantity);
    await cart.save();

    // Populate and return updated cart
    cart = await Cart.findOne({ user: req.userId })
      .populate('items.product', 'name price images brand countInStock specifications');

    res.json({
      success: true,
      message: 'Item added to cart',
      data: {
        cart: {
          items: cart.items,
          subtotal: cart.subtotal,
          itemCount: cart.itemCount
        }
      }
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Update cart item quantity
exports.updateQuantity = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    // Find the cart item
    const cartItem = cart.items.id(itemId);
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found'
      });
    }

    // Check stock availability
    const product = await Product.findById(cartItem.product);
    if (product && product.countInStock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.countInStock} items available in stock`
      });
    }

    // Update quantity
    cart.updateQuantity(itemId, quantity);
    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findOne({ user: req.userId })
      .populate('items.product', 'name price images brand countInStock specifications');

    res.json({
      success: true,
      message: 'Quantity updated',
      data: {
        cart: {
          items: updatedCart.items,
          subtotal: updatedCart.subtotal,
          itemCount: updatedCart.itemCount
        }
      }
    });
  } catch (error) {
    console.error('Update quantity error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.removeItem(itemId);
    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findOne({ user: req.userId })
      .populate('items.product', 'name price images brand countInStock specifications');

    res.json({
      success: true,
      message: 'Item removed from cart',
      data: {
        cart: {
          items: updatedCart.items,
          subtotal: updatedCart.subtotal,
          itemCount: updatedCart.itemCount
        }
      }
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.clearCart();
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      data: {
        cart: {
          items: [],
          subtotal: 0,
          itemCount: 0
        }
      }
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Sync cart (for merging guest cart with user cart)
exports.syncCart = async (req, res) => {
  try {
    const { items } = req.body;

    let cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      cart = new Cart({ user: req.userId, items: [] });
    }

    // Add each item from the request
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product && product.isActive && product.countInStock >= item.quantity) {
        cart.addItem(product, item.quantity);
      }
    }

    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findOne({ user: req.userId })
      .populate('items.product', 'name price images brand countInStock specifications');

    res.json({
      success: true,
      message: 'Cart synced',
      data: {
        cart: {
          items: updatedCart.items,
          subtotal: updatedCart.subtotal,
          itemCount: updatedCart.itemCount
        }
      }
    });
  } catch (error) {
    console.error('Sync cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
