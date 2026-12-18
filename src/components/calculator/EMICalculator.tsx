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
  const [principalDraft, setPrincipalDraft] = useState("1000000");
  const [rateDraft, setRateDraft] = useState("10");
  const [yearsDraft, setYearsDraft] = useState("5");
  const [principalError, setPrincipalError] = useState("");
  const [rateError, setRateError] = useState("");
  const [yearsError, setYearsError] = useState("");

  function commitPrincipal() {
    if (principalDraft.trim() === "") {
      setPrincipalDraft(String(principal));
      setPrincipalError("Enter a loan amount of at least ₹50,000.");
      return;
    }

    const value = Number(principalDraft);
    if (!Number.isFinite(value)) {
      setPrincipalDraft(String(principal));
      setPrincipalError("Enter a valid loan amount.");
      return;
    }

    const next = Math.min(10000000, Math.max(50000, value));
    setPrincipal(next);
    setPrincipalDraft(String(next));
    setPrincipalError(
      value < 50000
        ? "Loan amount adjusted to the minimum of ₹50,000."
        : value > 10000000
          ? "Loan amount adjusted to the maximum of ₹1 crore."
          : "",
    );
  }

  function commitRate() {
    if (rateDraft.trim() === "") {
      setRateDraft(String(rate));
      setRateError("Enter an interest rate from 0% to 30%.");
      return;
    }

    const value = Number(rateDraft);
    if (!Number.isFinite(value)) {
      setRateDraft(String(rate));
      setRateError("Enter a valid interest rate.");
      return;
    }

    const next = Math.min(30, Math.max(0, value));
    setRate(next);
    setRateDraft(String(next));
    setRateError(
      value < 0
        ? "Interest rate adjusted to the minimum of 0%."
        : value > 30
          ? "Interest rate adjusted to the maximum of 30%."
          : "",
    );
  }

  function commitYears() {
    if (yearsDraft.trim() === "") {
      setYearsDraft(String(years));
      setYearsError("Enter a tenure of at least 1 year.");
      return;
    }

    const value = Number(yearsDraft);
    if (!Number.isFinite(value)) {
      setYearsDraft(String(years));
      setYearsError("Enter a valid loan tenure.");
      return;
    }

    const next = Math.min(30, Math.max(1, Math.round(value)));
    setYears(next);
    setYearsDraft(String(next));
    setYearsError(
      value < 1
        ? "Tenure adjusted to the minimum of 1 year."
        : value > 30
          ? "Tenure adjusted to the maximum of 30 years."
          : "",
    );
  }

  function handleEnter(event: React.KeyboardEvent<HTMLInputElement>, commit: () => void) {
    if (event.key === "Enter") {
      event.preventDefault();
      commit();
      event.currentTarget.blur();
    }
  }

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
                value={principalDraft}
                aria-invalid={Boolean(principalError)}
                aria-describedby={principalError ? "loan-amount-error" : undefined}
                onChange={(event) => {
                  setPrincipalDraft(event.target.value);
                  setPrincipalError("");
                }}
                onBlur={commitPrincipal}
                onKeyDown={(event) => handleEnter(event, commitPrincipal)}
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
            onChange={(event) => {
              const value = Number(event.target.value);
              setPrincipal(value);
              setPrincipalDraft(String(value));
              setPrincipalError("");
            }}
          />
          <div className="range-limits"><span>₹50,000</span><span>₹1 crore</span></div>
          {principalError && <p className="field-error" id="loan-amount-error" role="status">{principalError}</p>}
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
                value={rateDraft}
                aria-invalid={Boolean(rateError)}
                aria-describedby={rateError ? "interest-rate-error" : undefined}
                onChange={(event) => {
                  setRateDraft(event.target.value);
                  setRateError("");
                }}
                onBlur={commitRate}
                onKeyDown={(event) => handleEnter(event, commitRate)}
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
            onChange={(event) => {
              const value = Number(event.target.value);
              setRate(value);
              setRateDraft(String(value));
              setRateError("");
            }}
          />
          <div className="range-limits"><span>0%</span><span>30%</span></div>
          {rateError && <p className="field-error" id="interest-rate-error" role="status">{rateError}</p>}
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
                value={yearsDraft}
                aria-invalid={Boolean(yearsError)}
                aria-describedby={yearsError ? "loan-tenure-error" : undefined}
                onChange={(event) => {
                  setYearsDraft(event.target.value);
                  setYearsError("");
                }}
                onBlur={commitYears}
                onKeyDown={(event) => handleEnter(event, commitYears)}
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
            onChange={(event) => {
              const value = Number(event.target.value);
              setYears(value);
              setYearsDraft(String(value));
              setYearsError("");
            }}
          />
          <div className="range-limits"><span>1 year</span><span>30 years</span></div>
          {yearsError && <p className="field-error" id="loan-tenure-error" role="status">{yearsError}</p>}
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
