import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CompanyMarquee.css';

const DEMO_COMPANIES = [
  'Demo Company 1',
  'Demo Company 2',
  'Demo Company 3',
  'Demo Company 4',
];

const CompanyMarquee = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await axios.get('https://recruitment-5dyc.onrender.com/api/jobs/all');
        if (Array.isArray(response.data) && response.data.length > 0) {
          // Extract top-level company names
          const companyNames = response.data
            .map(job => job.company)
            .filter(Boolean); // remove null or undefined
          const uniqueCompanies = [...new Set(companyNames)];
          setCompanies(uniqueCompanies);
        } else {
          setCompanies(DEMO_COMPANIES);
        }
      } catch (error) {
        console.error('Error fetching companies:', error);
        setCompanies(DEMO_COMPANIES);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  if (loading) {
    return <div>Loading companies...</div>;
  }

  return (
    <div className="marquee-container">
      <div className="marquee-head">
        <h1>Trusted by</h1>
        <button className="recruiter" onClick={() => window.location.href = '/register'}>
          Be a Recruiter
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-right">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
      <p className='marquee-subtitle'>Looking for talent? Let's connect!</p>
      <div className="marquee-track">
        {[...companies, ...companies].map((name, idx) => (
          <div key={idx} className="company-card">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyMarquee;
