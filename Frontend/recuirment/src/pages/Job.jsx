// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import JobCard from '../components/JobCard';
// import './Job.css';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import { Search } from 'lucide-react';

// const DEMO_JOBS = [
//   // ... same demo jobs as before
// ];

// function Job() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [locationFilter, setLocationFilter] = useState('');
//   const [typeFilter, setTypeFilter] = useState('');
//   const [companyFilter, setCompanyFilter] = useState('');
//   const [qualificationFilter, setQualificationFilter] = useState('');
//   const [skillFilter, setSkillFilter] = useState('');
//   const [minSalary, setMinSalary] = useState('');
//   const [maxSalary, setMaxSalary] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get('https://recruitment-5dyc.onrender.com/api/jobs/all')
//       .then((response) => {
//         if (Array.isArray(response.data) && response.data.length > 0) {
//           setJobs(response.data);
//         } else {
//           setJobs(DEMO_JOBS);
//         }
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error('Error fetching jobs:', error);
//         setJobs(DEMO_JOBS);
//         setLoading(false);
//       });
//   }, []);

//   const jobTitles = Array.from(new Set(jobs.map(job => job.job_title || job.title || '')));
//   const locations = Array.from(new Set(jobs.map(job => job.location)));
//   const types = Array.from(new Set(jobs.map(job => job.job_type || job.type)));
//   const companies = Array.from(new Set(jobs.map(job => job.company).filter(Boolean)));
//   const qualifications = Array.from(new Set(jobs.map(job => job.qualification).filter(Boolean)));

//   const filteredTitles = searchTerm
//     ? jobTitles.filter(title =>
//         title.toLowerCase().includes(searchTerm.toLowerCase())
//       )
//     : [];

//   const filteredJobs = jobs.filter(job => {
//     const locationMatch = locationFilter ? job.location === locationFilter : true;
//     const typeMatch = typeFilter ? (job.job_type || job.type) === typeFilter : true;
//     const companyMatch = companyFilter ? job.company === companyFilter : true;
//     const qualificationMatch = qualificationFilter ? job.qualification === qualificationFilter : true;
//     const skillMatch = skillFilter
//       ? (job.skills_required || []).some(skill =>
//           skill.toLowerCase().includes(skillFilter.toLowerCase())
//         )
//       : true;
//     const searchMatch = searchTerm
//       ? (job.job_title || job.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
//         (job.company || job.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
//         (job.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
//         (job.skills_required || []).some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
//       : true;

//     const salaryRangeMatch = (() => {
//       if (!minSalary && !maxSalary) return true;
//       const salaryMatch = job.salary?.match(/([\d,]+)/g);
//       if (!salaryMatch) return false;
//       const lower = parseInt(salaryMatch[0].replace(/,/g, ''), 10);
//       const upper = parseInt(salaryMatch[1]?.replace(/,/g, '') || lower, 10);
//       const minOk = minSalary ? upper >= parseInt(minSalary, 10) : true;
//       const maxOk = maxSalary ? lower <= parseInt(maxSalary, 10) : true;
//       return minOk && maxOk;
//     })();

//     return locationMatch && typeMatch && companyMatch && qualificationMatch && skillMatch && searchMatch && salaryRangeMatch;
//   });

//   const handleApply = (job) => {
//     navigate(`/apply/${job.id}`);
//   };

//   return (
//     <>
//       <Header />
//       <div className="job-header">
//         <h1>Find Jobs</h1>
//         <p>This is where the job listings will be displayed.</p>
//       </div>

//       <div className="main-content-area">
//         <aside className="left-sidebar">
//           <h2>Filters</h2>

//           <div className="filter-group">
//             <h3>Search Jobs</h3>
//             <div className="input-button search-input-container">
//               <Search id="Search" />
//               <input
//                 type="text"
//                 placeholder="Job title, keywords, or company"
//                 value={searchTerm}
//                 onChange={e => {
//                   setSearchTerm(e.target.value);
//                   setShowSuggestions(true);
//                 }}
//                 onFocus={() => setShowSuggestions(true)}
//                 onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
//                 autoComplete="off"
//               />
//               {showSuggestions && filteredTitles.length > 0 && searchTerm && (
//                 <ul className="suggestions-dropdown">
//                   {filteredTitles.map(title => (
//                     <li
//                       key={title}
//                       onMouseDown={(e) => {
//                         e.preventDefault();
//                         setSearchTerm(title);
//                         setShowSuggestions(false);
//                       }}
//                     >
//                       {title}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </div>

//           <div className="filter-group">
//             <h3>Location</h3>
//             <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
//               <option value="">All Locations</option>
//               {locations.map(loc => (
//                 <option key={loc} value={loc}>{loc}</option>
//               ))}
//             </select>
//           </div>

//           <div className="filter-group">
//             <h3>Job Type</h3>
//             <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
//               <option value="">All Types</option>
//               {types.map(type => (
//                 <option key={type} value={type}>{type}</option>
//               ))}
//             </select>
//           </div>

//           <div className="filter-group">
//             <h3>Company</h3>
//             <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)}>
//               <option value="">All Companies</option>
//               {companies.map(c => (
//                 <option key={c} value={c}>{c}</option>
//               ))}
//             </select>
//           </div>

//           <div className="filter-group">
//             <h3>Qualification</h3>
//             <select value={qualificationFilter} onChange={e => setQualificationFilter(e.target.value)}>
//               <option value="">All Qualifications</option>
//               {qualifications.map(q => (
//                 <option key={q} value={q}>{q}</option>
//               ))}
//             </select>
//           </div>

//           <div className="filter-group skill">
//             <h3>Skills</h3>
//             <input
//               type="text"
//               placeholder="e.g. React"
//               value={skillFilter}
//               onChange={(e) => setSkillFilter(e.target.value)}
//             />
//           </div>

//           <div className="filter-group salary">
//             <h3>Salary Range</h3>
//             <input
//               type="number"
//               placeholder="Min"
//               value={minSalary}
//               onChange={(e) => setMinSalary(e.target.value)}
//             />
//             <input
//               type="number"
//               placeholder="Max"
//               value={maxSalary}
//               onChange={(e) => setMaxSalary(e.target.value)}
//             />
//           </div>
//         </aside>

//         <main className="right-content">
//           <h1 className="available-jobs-heading">Available Jobs</h1>

//           {loading ? (
//             <p>Loading jobs...</p>
//           ) : (
//             <div className="job-list-grid">
//               {filteredJobs.length === 0 ? (
//                 <p className="no-jobs-message">No jobs found for selected filters.</p>
//               ) : (
//                 filteredJobs.map((job) => (
//                   <JobCard
//                     key={job.id}
//                     className="job-card"
//                     title={job.job_title || job.title}
//                     type={job.job_type || job.type}
//                     company={job.company || job.companyName}
//                     location={job.location}
//                     salary={job.salary}
//                     description={job.description}
//                     skills={job.skills_required || job.skills || []}
//                     qualification={job.qualification}
//                     onApply={() => handleApply(job)}
//                   />
//                 ))
//               )}
//             </div>
//           )}
//         </main>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default Job;

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import JobCard from '../components/JobCard';
import './Job.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Search } from 'lucide-react';

const DEMO_JOBS = [
  // ... same demo jobs as before
];

function Job() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [qualificationFilter, setQualificationFilter] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [minSalary, setMinSalary] = useState('');
  const [maxSalary, setMaxSalary] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (jobs.length === 0) return; // ⛔ wait until jobs are fetched

    const params = new URLSearchParams(location.search);
    if (params.get('type')) setTypeFilter(params.get('type'));
    if (params.get('location')) setLocationFilter(params.get('location'));
    if (params.get('company')) setCompanyFilter(params.get('company'));
    if (params.get('qualification')) setQualificationFilter(params.get('qualification'));
    if (params.get('skills')) setSkillFilter(params.get('skills'));
  }, [location.search, jobs]); // ✅ runs again when jobs are fetched


  useEffect(() => {
    axios.get('https://recruitment-5dyc.onrender.com/api/jobs/all')
      .then((response) => {
        if (Array.isArray(response.data) && response.data.length > 0) {
          setJobs(response.data);
        } else {
          setJobs(DEMO_JOBS);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching jobs:', error);
        setJobs(DEMO_JOBS);
        setLoading(false);
      });
  }, []);

  const jobTitles = Array.from(new Set(jobs.map(job => job.job_title || job.title || '')));
  const locations = Array.from(new Set(jobs.map(job => job.location)));
  const types = Array.from(new Set(jobs.map(job => job.job_type || job.type)));
  const companies = Array.from(new Set(jobs.map(job => job.company).filter(Boolean)));
  const qualifications = Array.from(new Set(jobs.map(job => job.qualification).filter(Boolean)));

  const filteredTitles = searchTerm
    ? jobTitles.filter(title =>
        title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const filteredJobs = jobs.filter(job => {
    const locationMatch = locationFilter ? job.location === locationFilter : true;
    const typeMatch = typeFilter
      ? (job.job_type || job.type || '').toLowerCase() === typeFilter.toLowerCase()
      : true;

    const companyMatch = companyFilter ? job.company === companyFilter : true;
    const qualificationMatch = qualificationFilter ? job.qualification === qualificationFilter : true;
    const skillMatch = skillFilter
      ? (job.skills_required || []).some(skill =>
          skill.toLowerCase().includes(skillFilter.toLowerCase())
        )
      : true;
    const searchMatch = searchTerm
      ? (job.job_title || job.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.company || job.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.skills_required || []).some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      : true;

    const salaryRangeMatch = (() => {
      if (!minSalary && !maxSalary) return true;
      const salaryMatch = job.salary?.match(/([\d,]+)/g);
      if (!salaryMatch) return false;
      const lower = parseInt(salaryMatch[0].replace(/,/g, ''), 10);
      const upper = parseInt(salaryMatch[1]?.replace(/,/g, '') || lower, 10);
      const minOk = minSalary ? upper >= parseInt(minSalary, 10) : true;
      const maxOk = maxSalary ? lower <= parseInt(maxSalary, 10) : true;
      return minOk && maxOk;
    })();

    return locationMatch && typeMatch && companyMatch && qualificationMatch && skillMatch && searchMatch && salaryRangeMatch;
  });

  const handleApply = (job) => {
    navigate(`/apply/${job.id}`);
  };

  return (
    <>
      <Header />
      <div className="job-header">
        <h1>Find Jobs</h1>
        <p>This is where the job listings will be displayed.</p>
      </div>

      <div className="main-content-area">
        <aside className="left-sidebar">
          <h2>Filters</h2>

          <div className="filter-group">
            <h3>Search Jobs</h3>
            <div className="input-button search-input-container">
              <Search id="Search" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                value={searchTerm}
                onChange={e => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
                autoComplete="off"
              />
              {showSuggestions && filteredTitles.length > 0 && searchTerm && (
                <ul className="suggestions-dropdown">
                  {filteredTitles.map(title => (
                    <li
                      key={title}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setSearchTerm(title);
                        setShowSuggestions(false);
                      }}
                    >
                      {title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="filter-group">
            <h3>Location</h3>
            <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <h3>Job Type</h3>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <h3>Company</h3>
            <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)}>
              <option value="">All Companies</option>
              {companies.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <h3>Qualification</h3>
            <select value={qualificationFilter} onChange={e => setQualificationFilter(e.target.value)}>
              <option value="">All Qualifications</option>
              {qualifications.map(q => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>

          <div className="filter-group skill">
            <h3>Skills</h3>
            <input
              type="text"
              placeholder="e.g. React"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>

          <div className="filter-group salary">
            <h3>Salary Range</h3>
            <input
              type="number"
              placeholder="Min"
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
            />
            <input
              type="number"
              placeholder="Max"
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
            />
          </div>
        </aside>

        <main className="right-content">
          <h1 className="available-jobs-heading">Available Jobs</h1>

          {loading ? (
            <p>Loading jobs...</p>
          ) : (
            <div className="job-list-grid">
              {filteredJobs.length === 0 ? (
                <p className="no-jobs-message">No jobs found for selected filters.</p>
              ) : (
                filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    className="job-card"
                    title={job.job_title || job.title}
                    type={job.job_type || job.type}
                    company={job.company || job.companyName}
                    location={job.location}
                    salary={job.salary}
                    description={job.description}
                    skills={job.skills_required || job.skills || []}
                    qualification={job.qualification}
                    onApply={() => handleApply(job)}
                  />
                ))
              )}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Job;
