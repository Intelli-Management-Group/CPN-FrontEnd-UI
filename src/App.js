import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import "./assets/css/style.css";
import "./assets/css/responsive.css";
import ProductDetails from './pages/ProductsDetails/ProductDetails';
import CartPage from './pages/Cart/Cart';
import CheckoutPage from './pages/Checkout/Checkout';
import ThankYouScreen from './pages/ThankYou/ThankYou';
import LoginScreen from './pages/Login/Login';
import SignUp from './pages/SignUP/SignUp';
import PrivateRoute from './PrivateRoute';
import { useSelector } from 'react-redux';
import MyAccount from './pages/MyAccount/MyAccount';
import ForgotPassword from "./pages/ForgotPassword";
import CreateNewPassword from "./pages/ForgotPassword/CreateNewPassword";

function App() {
  const AuthData = useSelector(state => state.AuthReducer.userData);
  const GuestData = useSelector(state => state.AuthReducer.guestUserData);
  const isLoggedIn = Boolean(AuthData || GuestData);

  return (
    <div className='pagebox'>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/products-details/1" replace />} />
          <Route path="/products-details/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/confirm-password" element={<CreateNewPassword />} />
          <Route
            path="/my-account"
            element={<PrivateRoute element={<MyAccount />} isAuthenticated={isLoggedIn} fallbackPath="/login" />}
          />
          <Route
            path="/checkout"
            element={<PrivateRoute element={<CheckoutPage />} isAuthenticated={isLoggedIn} fallbackPath="/login" />}
          />
          <Route
            path="/thankyou"
            element={<PrivateRoute element={<ThankYouScreen />} isAuthenticated={isLoggedIn} fallbackPath="/login" />}
          />
          <Route path="*" element={<Navigate to="/products-details/1" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

