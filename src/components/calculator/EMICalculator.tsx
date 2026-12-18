"use client";

import { useMemo, useState } from "react";
import { calculateEmi } from "@/lib/emi";

const formatInr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export function EMICalculator({ compact = false }: { compact?: boolean }) {
  const [principal, setPrincipal] = useState(10_00_000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => calculateEmi(principal, rate, years * 12),
    [principal, rate, years],
  );

  const principalPercent =
    result.totalPayment > 0
      ? (result.principal / result.totalPayment) * 100
      : 100;

  return (
    <div className={`calculator ${compact ? "calculator-compact" : ""}`}>
      <div className="calculator-controls">
        <div className="field">
          <div className="field-heading">
            <label htmlFor="loan-amount">Loan amount</label>
            <div className="number-input">
              <span>₹</span>
              <input
                id="loan-amount"
                type="number"
                min={50000}
                max={10000000}
                step={10000}
                value={principal}
                onChange={(event) =>
                  setPrincipal(
                    Math.min(10000000, Math.max(50000, Number(event.target.value) || 50000)),
                  )
                }
              />
            </div>
          </div>
          <input
            aria-label="Loan amount slider"
            type="range"
            min={50000}
            max={10000000}
            step={10000}
            value={principal}
            onChange={(event) => setPrincipal(Number(event.target.value))}
          />
          <div className="range-limits"><span>₹50,000</span><span>₹1 crore</span></div>
        </div>

        <div className="field">
          <div className="field-heading">
            <label htmlFor="interest-rate">Annual interest rate</label>
            <div className="number-input small-input">
              <input
                id="interest-rate"
                type="number"
                min={0}
                max={30}
                step={0.1}
                value={rate}
                onChange={(event) =>
                  setRate(Math.min(30, Math.max(0, Number(event.target.value) || 0)))
                }
              />
              <span>%</span>
            </div>
          </div>
          <input
            aria-label="Annual interest rate slider"
            type="range"
            min={0}
            max={30}
            step={0.1}
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
          />
          <div className="range-limits"><span>0%</span><span>30%</span></div>
        </div>

        <div className="field">
          <div className="field-heading">
            <label htmlFor="loan-tenure">Loan tenure</label>
            <div className="number-input small-input">
              <input
                id="loan-tenure"
                type="number"
                min={1}
                max={30}
                step={1}
                value={years}
                onChange={(event) =>
                  setYears(Math.min(30, Math.max(1, Number(event.target.value) || 1)))
                }
              />
              <span>years</span>
            </div>
          </div>
          <input
            aria-label="Loan tenure slider"
            type="range"
            min={1}
            max={30}
            step={1}
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
          />
          <div className="range-limits"><span>1 year</span><span>30 years</span></div>
        </div>
      </div>

      <aside className="calculator-results" aria-live="polite">
        <p className="result-label">Your estimated monthly EMI</p>
        <p className="emi-value">{formatInr(result.emi)}</p>

        <div
          className="donut"
          role="img"
          aria-label={`Principal ${principalPercent.toFixed(0)} percent, interest ${(100 - principalPercent).toFixed(0)} percent`}
          style={{
            background: `conic-gradient(var(--green) 0 ${principalPercent}%, var(--brass) ${principalPercent}% 100%)`,
          }}
        >
          <div />
        </div>

        <dl className="result-list">
          <div><dt><span className="legend-dot green" />Principal amount</dt><dd>{formatInr(result.principal)}</dd></div>
          <div><dt><span className="legend-dot brass" />Total interest</dt><dd>{formatInr(result.totalInterest)}</dd></div>
          <div><dt>Total amount payable</dt><dd>{formatInr(result.totalPayment)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
