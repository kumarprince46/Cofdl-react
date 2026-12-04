import React from 'react';
import useCountUp from '../../hooks/Home/useCountUp';

/**
 * One animated stat in the "Global Equipment Intelligence Hub" band.
 * It's its own component because each stat needs its own useCountUp hook
 * (hooks can't be called inside a .map()).
 */
const StatItem = ({ icon, value, duration, suffix = '', label }) => {
  const { ref, count } = useCountUp(value, duration);

  return (
    <div className="global-hub-stat" ref={ref}>
      <span className="global-hub-stat-icon">{icon}</span>
      <span className="global-hub-stat-number">
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="global-hub-stat-label">{label}</span>
    </div>
  );
};

export default StatItem;
