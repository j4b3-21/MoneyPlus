import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EMICalculator } from "@/components/calculator/EMICalculator";

export const metadata: Metadata = {
  title: "EMI Calculator",
  description:
    "Estimate monthly loan repayments, interest and total payable amount with an illustrative EMI calculator.",
};

export default function EmiCalculatorPage() {
  return (
    <>
      <section className="page-hero calculator-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="page-kicker">Planning tool</p>
            <h1>Calculate an indicative EMI.</h1>
          </div>
          <p>Adjust the loan amount, interest rate and tenure to understand how a repayment estimate changes.</p>
        </div>
      </section>

      <section className="section calculator-section">
        <div className="container">
          <EMICalculator />
          <p className="calculator-disclaimer">
            EMI calculations are indicative estimates based on the values entered. Actual interest rates, fees,
            loan terms and repayment schedules depend on the lending institution and its applicable terms.
          </p>
        </div>
      </section>

      <section className="section calculator-help">
        <div className="container help-grid">
          <div>
            <p className="page-kicker">Need more context</p>
            <h2>Need help understanding your loan options?</h2>
          </div>
          <div>
            <p>An EMI estimate is only one part of financial planning. Speak with our team to discuss your requirements.</p>
            <Link className="text-link" href="/contact">Discuss Your Requirement <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
