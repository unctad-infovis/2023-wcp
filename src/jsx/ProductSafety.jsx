import { useRef } from 'react';

import Article from '../ArticleProductSafety.mdx';

import IndicatorContainer from './components/IndicatorContainer.jsx';

import './../styles/styles.css';

const components = {
  IndicatorContainer
};

const App = () => {
  const appRef = useRef();

  window.appRef = appRef;

  return (
    <div className="app" ref={appRef}>
      <Article components={components} />
      <noscript>Your browser does not support JavaScript!</noscript>
    </div>
  );
};

export default App;
