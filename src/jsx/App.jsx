import { useRef } from 'react';

import Article from '../Article.mdx';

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
    </div>
  );
};

export default App;
