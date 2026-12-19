import type { ComparisonRow } from "@/lib/data/types";
import "./PackageComparison.css";

interface PackageComparisonProps {
  rows: ComparisonRow[];
}

export default function PackageComparison({ rows }: PackageComparisonProps) {
  return (
    <div className="package-comparison">
      <div className="package-comparison__header">
        <h3 className="package-comparison__title">Compare Deliverables</h3>
        <p className="package-comparison__sub">
          A side-by-side overview of what is included in each wedding collection.
        </p>
      </div>

      <div className="package-comparison__scroll">
        <table className="package-comparison__table">
          <thead>
            <tr>
              <th scope="col">Deliverable</th>
              <th scope="col">Basic</th>
              <th scope="col" className="package-comparison__col-highlight">
                Standard
              </th>
              <th scope="col">Premium</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.feature}>
                <th scope="row">{row.feature}</th>
                <td>{row.basic}</td>
                <td className="package-comparison__col-highlight">{row.standard}</td>
                <td>{row.premium}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
