import React from 'react';
import PublicationItem from './PublicationItem';
import reportsData from '../../data/reports.json';
import './ReportSection.css';

function ReportSection() {
  return (
    <section className="publications-section reports-section" id="reports" aria-labelledby="reports-heading">
      <div className="publications-header">
        <h2 id="reports-heading">📑 Commissioned Research Reports</h2>
      </div>
      <div className="publications-list">
        {reportsData.map((report) => (
          <PublicationItem key={report.title} {...report} />
        ))}
      </div>
    </section>
  );
}

export default ReportSection;
