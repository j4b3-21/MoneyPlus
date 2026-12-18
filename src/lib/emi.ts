export type EmiResult = {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
};

export function calculateEmi(
  principal: number,
  annualRate: number,
  tenureMonths: number,
): EmiResult {
  const p = Math.max(0, principal);
  const n = Math.max(0, Math.round(tenureMonths));
  if (!p || !n) {
    return { emi: 0, totalInterest: 0, totalPayment: 0, principal: p };
  }

  if (annualRate === 0) {
    const emi = p / n;
    return { emi, totalInterest: 0, totalPayment: p, principal: p };
  }

  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, n);
  const emi = (p * r * factor) / (factor - 1);
  const totalPayment = emi * n;

  return {
    emi,
    totalInterest: totalPayment - p,
    totalPayment,
    principal: p,
  };
}

