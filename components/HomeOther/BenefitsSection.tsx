import { LANDING_BENEFITS } from '@/json/academyData';

export function BenefitsSection() {
  return (
    <div className="workshop-benefits">
      <h3>What You Get</h3>
      <ul>
        {LANDING_BENEFITS.map((benefit) => (
          <li key={benefit}>
            <i className="fas fa-check-circle" aria-hidden="true" /> {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
}
