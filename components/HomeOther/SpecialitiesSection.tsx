import { OUR_SPECIALITIES } from '@/json/academyData';

export function SpecialitiesSection() {
  return (
    <div className="workshop-benefits" style={{ marginTop: 56 }}>
      <h3>Our Specialities</h3>
      <ul>
        {OUR_SPECIALITIES.map((item) => (
          <li key={item}>
            <i className="fas fa-star" style={{ color: 'var(--brand)' }} aria-hidden="true" />{' '}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
