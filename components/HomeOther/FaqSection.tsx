'use client';

import { useState } from 'react';
import { LANDING_FAQS } from '@/json/academyData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-wrapper">
      <div className="workshop-benefits" style={{ maxWidth: 900, margin: '56px auto' }}>
        <h3>FREQUENTLY ASKED QUESTIONS</h3>

        <div className="pro-faq-list">
          {LANDING_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className={`pro-faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="pro-faq-q"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className="arrow">▾</span>
                </button>
                <div className="pro-faq-a">{faq.answer}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
