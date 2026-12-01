import React from 'react';
import './JobCard.css';

// const JobCard = ({ title, company, location, type, salary, onApply }) => {
//   return (
//     <div className="job-card">
//       <div className="job-card-header">
//         <h2 className="job-title">{title}</h2>
//         <span className="job-type">{type}</span>
//       </div>
//       <p className="company-name">{company}</p>
//       <p className="job-location">{location}</p>
//       <p className="job-salary">💰 {salary}</p>
//       <button className="apply-button" onClick={onApply}>
//         Apply Now
//       </button>
//     </div>
//   );
// };

// Example JobCard component
function JobCard({ title, company, location, type, salary, onApply, description, skills, qualification, style }) {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-header-left">
          <h2 className="job-title">{title}</h2>
        </div>
    </div>


      <p className="job-description">{description}</p>
      <p className="company-name">💼 {company}</p>
      <p className="job-salary">💰 {salary}</p>
      <p className="job-skills">🛠️ Skills: {skills.join(', ')}</p>
      <p className="job-qualifications">🎓 Qualifications: {qualification}</p>
      <div className="job-header-right">
        <span className="job-type">
          {type === 'Remote' && '🏡 Remote'}
          {type === 'Part-Time' && '⏰ Part-Time'}
          {type === 'Internship' && '🧑‍🎓 Internship'}
          {type === 'Full-Time' && '🕒 Full-Time'}
        </span>
        <div className="vertical-divider"></div>
        <span className="job-location">📍 {location}</span>
      </div>
      <button className="apply-button" onClick={onApply}>Apply Now</button>
    </div>

  );
}


export default JobCard;

