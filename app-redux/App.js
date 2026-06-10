import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import CartScreen from './src/components/CartScreen';

export default function App() {
  return (
    <Provider store={store}>
      <CartScreen />
    </Provider>
  );
}