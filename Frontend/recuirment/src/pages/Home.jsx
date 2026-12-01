import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './style.css';
import '../styles/variables.css';
import Header from '../components/Header';
import JobCard from '../components/JobCard';
import Footer from '../components/Footer';
import CompanyMarquee from '../components/CompanyMarquee';
import CategoryMarquee from '../components/CategoryMarquee';
import { Briefcase, Building, Users } from 'lucide-react';
// import { Fade, Slide } from 'react-awesome-reveal';
const DEMO_JOBS = [
  // same mock data as before
];
function Home() {

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  // const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  // const [showSuggestions, setShowSuggestions] = useState(false);

  // const jobTitles = Array.from(new Set(jobs.map(job => job.title)));
  // const filteredTitles = searchTerm
  //   ? jobTitles.filter(title =>
  //       title.toLowerCase().includes(searchTerm.toLowerCase())
  //     )
  //   : [];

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

  const handleApply = (job) => {
    navigate(`/apply/${job.id}`);
  };

  const types = Array.from(
    new Set(jobs.map(job => job.job_type || job.type).filter(Boolean))
  );

  const locations = Array.from(new Set(jobs.map(job => job.location)));
  const companies = Array.from(new Set(
    jobs.map(job => job.company || job.recruiter?.companyName).filter(Boolean)
  ));

  const filteredJobs = jobs.filter(job => {
    const locationMatch = locationFilter ? job.location === locationFilter : true;
    const typeMatch = typeFilter ? (job.job_type || job.type) === typeFilter : true;
    const companyMatch = companyFilter
    ? (job.company || job.recruiter?.companyName) === companyFilter
    : true;
    return locationMatch && companyMatch && typeMatch;
  });

  return (
    <>
    <Header />
      <section className="hero-section">
      <div className="hero-image-container">
        <img src={process.env.PUBLIC_URL + '/images/hero-main.jpg'} alt="Person working on laptop" className="hero-image" />
      </div>
      <div className="hero-content">
        <h1>Find jobs, hire talent, achieve goals</h1>
        <p className="find-dream-job">Find your dream job</p>
        <div className="search-bar">
          <div className="input-group">
            <span className="icon-location">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </span>
            <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
              <option value="">Location</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <span className="icon-browse">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-briefcase"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
            </span>
            <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)}>
              <option value="">Company</option>
              {companies.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
    <section className="stats">
        <div>
          <div>
            <div>
              <div>
                <Briefcase/>
              </div>
              <h3>10,000+</h3>
              <p>Active Job Listings</p>
            </div>
            <div>
              <div>
                <Building/>
              </div>
              <h3>5,000+</h3>
              <p>Trusted Companies</p>
            </div>
            <div>
              <div>
                <Users/>
              </div>
              <h3>100,000+</h3>
              <p>Job Seekers</p>
            </div>
          </div>
        </div>
      </section>
    <section className="job-by-type-section container">
      <div className="job-type-main-header">
        <h2 className="section-title">Explore job by type</h2>
        <button className="view-all-button">
          View all jobs
        </button>
      </div>
      <div className="job-types-grid grid">
        <div className="job-type-card" onClick={() => navigate('/jobs?type=internship')}>
          <img src={process.env.PUBLIC_URL + '/images/international.jpg'} alt="Internship Job Type" />
          <div className="card-overlay">
            <h3>Internships</h3>
          </div>
        </div>
        <div className="job-type-card" onClick={() => navigate('/jobs?type=part-time')}>
          <img src={process.env.PUBLIC_URL + '/images/FullTime.jpg'} alt="Part-Time Job Type" />
          <div className="card-overlay">
            <h3>Part-Time</h3>
          </div>
        </div>
        <div className="job-type-card" onClick={() => navigate('/jobs?type=remote')}>
          <img src={process.env.PUBLIC_URL + '/images/home.jpg'} alt="Remote Job Type" />
          <div className="card-overlay">
            <h3>Remote</h3>
          </div>
        </div>
        <div className="job-type-card" onClick={() => navigate('/jobs?type=full-time')}>
          <img src={process.env.PUBLIC_URL + '/images/PartTime.jpg'} alt="Full-Time Job Type" />
          <div className="card-overlay">
            <h3>Full-Time</h3>
          </div>
        </div>
      </div>
    </section>
    <CategoryMarquee />
    <CompanyMarquee />
      <div className="home-job-list">
        <h1>Available Jobs</h1>

        {/* Filter Section */}
        <div className="filter-section">
          <div>
            <label>Location: </label>
            <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
              <option value="">All</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Type: </label>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="">All</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {loading  ? (
          <p>Loading jobs...</p>
        ) : (
          <>
            <div className="home-job-list-grid">
              {filteredJobs.length === 0 ? (
                <p>No jobs found for selected filters.</p>
              ) : (
                filteredJobs.slice(0, 5).map((job) => (
                  <JobCard className="job-card"
                  key={job.id}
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
            {/* Show "View All Jobs" button if there are more than 5 jobs */}
            {filteredJobs.length > 2 && (
              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <button id='view-all-jobs-button'
                  onClick={() => navigate('/jobs')}
                >
                  View All Jobs 👉
                </button>
              </div>
            )}

          </>
        )}
        </div>
            <Footer />
          </>
        );
      }

export default Home;