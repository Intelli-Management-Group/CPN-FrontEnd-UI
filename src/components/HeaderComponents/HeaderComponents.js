import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Cookies from 'js-cookie';
import ImageComponent from '../ImageComponents/ImageComponents';
import { Toast, notifySuccess } from '../ToastComponents/ToastComponents';
import AuthServices from '../../services/AuthServices';
import { setGuestUser, setUserData, setUserLogInOrNot, setUserShowGuestOrNot } from '../../redux/action/auth-action';
import cartsIcon from '../../assets/images/cart.svg';
import accountIcon from '../../assets/images/account.svg';

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);
  const cartItems = useSelector(state => state.CartReducer.cartItems);
  const AuthData = useSelector(state => state.AuthReducer.userData?.uuid);
  const GuestData = useSelector(state => state.AuthReducer.guestUserData?.guestUserId);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const logout = () => {
    const clearSession = () => {
      Cookies.set('userToken', JSON.stringify(''), { expires: 1000 });
      dispatch(setUserData({}));
      dispatch(setGuestUser({}));
      dispatch(setUserLogInOrNot(false));
      setIsOpen(false);
      notifySuccess('Logout successful');
      navigate('/products-details/1');
    };

    if (Cookies.get('userToken')) {
      AuthServices.customerLogout()
        .then(clearSession)
        .catch((error) => console.log(error));
      return;
    }

    clearSession();
  };

  return (
    <>
      <header
        className="header-visible"
        style={{
          height: 60,
          width: '100%',
          backgroundColor: '#4f95f7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          position: 'relative',
          zIndex: 200
        }}
      >
      <span onClick={() => navigate('/')} style={{ color: '#fff', fontSize: 18, fontWeight: 500, cursor: 'pointer' }}>Home</span>
      <div className="icons-container" style={{ display: 'flex', alignItems: 'center', gap: 32, marginLeft: 0 }}>
        <div
          className="icon"
          style={{ position: 'relative', display: 'flex', alignItems: 'center', background: 'transparent', cursor: 'pointer' }}
          onClick={() => navigate('/cart')}
        >
          <ImageComponent
            src={cartsIcon}
            alt="Cart"
            classAtribute="fs-6 cartsHeight"
          />
          {cartItems.length > 0 && (
            <span id="checkout_items" className="checkout_items">
              {cartItems.reduce((total, item) => total + JSON.parse(item.purchaseQty), 0)}
            </span>
          )}
        </div>

        <div
          className="icon"
          ref={dropdownRef}
          style={{ position: 'relative', background: 'transparent', cursor: 'pointer' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <ImageComponent src={accountIcon} alt="Account" classAtribute="fs-6" />
          {isOpen && (
            <div
              className="dropdown-content"
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 18px)',
                zIndex: 201,
                backgroundColor: '#fff',
                width: 190,
                minWidth: 190,
                padding: 0,
                borderRadius: 4,
                whiteSpace: 'nowrap'
              }}
            >
              {AuthData === undefined && GuestData === undefined ? (
                <Link
                  to="/login"
                  onClick={() => dispatch(setUserShowGuestOrNot(true))}
                  style={{ display: 'block', padding: '10px 12px', whiteSpace: 'nowrap' }}
                >
                  Login/Sign up
                </Link>
              ) : (
                <>
                  {AuthData ? <Link to="/my-account" className="btn btn-link d-block w-100 text-start text-decoration-none" style={{ padding: '10px 12px', whiteSpace: 'nowrap' }}>My Account</Link> : <span className="disabled-link d-block" style={{ padding: '10px 12px', whiteSpace: 'nowrap', cursor: 'not-allowed' }}>My Account</span>}
                  <button type="button" onClick={logout} className="btn btn-link d-block w-100 text-start text-decoration-none" style={{ padding: '10px 12px', whiteSpace: 'nowrap' }}>
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      </header>
      <Toast />
    </>
  );
}

export default Header;