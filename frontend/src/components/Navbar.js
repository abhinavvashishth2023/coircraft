import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut, LayoutDashboard, Leaf } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  
  const { user, login, register, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const cartItemsCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login(loginEmail, loginPassword);
    if (success) {
      setAuthModalOpen(false);
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const success = await register(registerEmail, registerPassword, registerName);
    if (success) {
      setAuthModalOpen(false);
      setRegisterEmail('');
      setRegisterPassword('');
      setRegisterName('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
            <Leaf className="w-8 h-8 text-[#4CAF50]" />
            <span className="font-['Playfair_Display'] font-bold text-2xl text-[#5D4037]">Coir & Craft</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-stone-700 hover:text-[#5D4037] font-medium transition-colors" data-testid="nav-home">Home</Link>
            <Link to="/shop" className="text-stone-700 hover:text-[#5D4037] font-medium transition-colors" data-testid="nav-shop">Shop</Link>
            <Link to="/about" className="text-stone-700 hover:text-[#5D4037] font-medium transition-colors" data-testid="nav-about">About</Link>
            <Link to="/why-coir" className="text-stone-700 hover:text-[#5D4037] font-medium transition-colors" data-testid="nav-why-coir">Why Coir</Link>
            <Link to="/contact" className="text-stone-700 hover:text-[#5D4037] font-medium transition-colors" data-testid="nav-contact">Contact</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative" data-testid="cart-icon">
              <ShoppingCart className="w-6 h-6 text-stone-700 hover:text-[#5D4037] transition-colors" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#4CAF50] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium" data-testid="cart-count">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                {user.role === 'admin' && (
                  <Button
                    onClick={() => navigate('/admin')}
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                    data-testid="admin-dashboard-btn"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin
                  </Button>
                )}
                <Button
                  onClick={logout}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                  data-testid="logout-btn"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => setAuthModalOpen(true)}
                className="hidden md:flex bg-[#5D4037] hover:bg-[#4E342E] text-white rounded-full px-6"
                data-testid="login-btn"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-stone-700"
              data-testid="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-100" data-testid="mobile-menu">
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/about" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/why-coir" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Why Coir</Link>
              <Link to="/contact" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-stone-700 hover:text-[#5D4037] font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Admin Dashboard</Link>
                  )}
                  <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="text-left text-stone-700 hover:text-[#5D4037] font-medium py-2">Logout</button>
                </>
              ) : (
                <button onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }} className="text-left text-stone-700 hover:text-[#5D4037] font-medium py-2">Login / Sign Up</button>
              )}
            </div>
          </div>
        )}
      </div>

      <Dialog open={authModalOpen} onOpenChange={setAuthModalOpen}>
        <DialogContent className="sm:max-w-md" data-testid="auth-modal">
          <DialogHeader>
            <DialogTitle className="font-['Playfair_Display'] text-2xl text-center">Welcome</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" data-testid="login-tab">Login</TabsTrigger>
              <TabsTrigger value="register" data-testid="register-tab">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4" data-testid="login-form">
                <div>
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    data-testid="login-email-input"
                  />
                </div>
                <div>
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    data-testid="login-password-input"
                  />
                </div>
                <Button type="submit" className="w-full bg-[#5D4037] hover:bg-[#4E342E] rounded-full" data-testid="login-submit-btn">
                  Login
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4" data-testid="register-form">
                <div>
                  <Label htmlFor="register-name">Full Name</Label>
                  <Input
                    id="register-name"
                    type="text"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    required
                    data-testid="register-name-input"
                  />
                </div>
                <div>
                  <Label htmlFor="register-email">Email</Label>
                  <Input
                    id="register-email"
                    type="email"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    required
                    data-testid="register-email-input"
                  />
                </div>
                <div>
                  <Label htmlFor="register-password">Password</Label>
                  <Input
                    id="register-password"
                    type="password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    required
                    data-testid="register-password-input"
                  />
                </div>
                <Button type="submit" className="w-full bg-[#5D4037] hover:bg-[#4E342E] rounded-full" data-testid="register-submit-btn">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </nav>
  );
};

export default Navbar;