import useIsVisible from '@unctad-infovis/general-tools/helpers/UseIsVisible.js';

function IndicatorList({ text, value }) {
  const [setNode, isVisible] = useIsVisible(0.3);

  return (
    <li ref={setNode}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#72bf44" strokeWidth="4" strokeDasharray={`${(value[0] / value[1]) * 100}, 100`} className={isVisible ? 'animate' : ''} />
      </svg>
      <span className="value">
        <span className={`number ${value[0] > 50 ? 'high' : value[0] > 30 ? 'medium' : 'low'}`}>{value[0]}</span>
      </span>{' '}
      {text}
    </li>
  );
}

export default IndicatorList;
