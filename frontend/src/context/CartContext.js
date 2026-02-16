import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useAuth } from './AuthContext';

const CartContext = createContext();
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [sessionId, setSessionId] = useState(localStorage.getItem('sessionId') || generateSessionId());
  const { user, token } = useAuth();

  function generateSessionId() {
    const id = 'session_' + Math.random().toString(36).substr(2, 9) + Date.now();
    localStorage.setItem('sessionId', id);
    return id;
  }

  useEffect(() => {
    fetchCart();
  }, [user, token]);

  const fetchCart = async () => {
    try {
      if (user && token) {
        const response = await axios.get(`${API}/cart`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCart(response.data);
      } else {
        const response = await axios.get(`${API}/cart/guest/${sessionId}`);
        setCart(response.data);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      if (user && token) {
        await axios.post(
          `${API}/cart/add`,
          { product_id: productId, quantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(`${API}/cart/guest/add`, {
          product_id: productId,
          quantity,
          session_id: sessionId
        });
      }
      await fetchCart();
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      if (user && token) {
        await axios.delete(`${API}/cart/item/${productId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.delete(`${API}/cart/guest/${sessionId}/item/${productId}`);
      }
      await fetchCart();
      toast.success('Removed from cart');
    } catch (error) {
      toast.error('Failed to remove from cart');
    }
  };

  const clearCart = () => {
    setCart({ items: [] });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};