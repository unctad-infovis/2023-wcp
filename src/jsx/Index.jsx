import { createRoot } from 'react-dom/client';

import App from './App.jsx';
import AppECommerce from './ECommerce.jsx';
import AppProductSafety from './ProductSafety.jsx';

const container = document.getElementById('app-root-2023-wcp');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}

const containerECommerce = document.getElementById('app-root-2023-wcp_ecommerce');
if (containerECommerce) {
  const rootECommerce = createRoot(containerECommerce);
  rootECommerce.render(<AppECommerce />);
}

const containerProductSafety = document.getElementById('app-root-2023-wcp_productsafety');
if (containerProductSafety) {
  const rootProductSafety = createRoot(containerProductSafety);
  rootProductSafety.render(<AppProductSafety />);
}
