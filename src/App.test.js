import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-redux', () => ({
  useSelector: (selector) => selector({ AuthReducer: { userData: {}, guestUserData: {} } }),
}));

jest.mock('./pages/ProductsDetails/ProductDetails', () => () => 'Coconut Water storefront');
jest.mock('./pages/Cart/Cart', () => () => null);
jest.mock('./pages/Checkout/Checkout', () => () => null);
jest.mock('./pages/ThankYou/ThankYou', () => () => null);
jest.mock('./pages/Login/Login', () => () => null);
jest.mock('./pages/SignUP/SignUp', () => () => null);
jest.mock('./pages/MyAccount/MyAccount', () => () => null);
jest.mock('./pages/ForgotPassword', () => () => null);
jest.mock('./pages/ForgotPassword/CreateNewPassword', () => () => null);

test('opens the Coconut Water page at the root route', () => {
  render(<App />);

  expect(screen.getByText('Coconut Water storefront')).toBeInTheDocument();
});
