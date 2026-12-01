import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import './JobApplicationList.css';
import ApplicationDetailsCard from '../components/ApplicationDetailCard';

function JobApplicationList() {
  const [applications, setApplications] = useState([]);
  const [jobTitle, setJobTitle] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    skill: [],
    branch: '',
    hasResume: '',
    });


  const navigate = useNavigate();
  const { jobId } = useParams();

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await axios.get(
          `https://recruitment-5dyc.onrender.com/api/applications/job/${jobId}`
        );
        setApplications(response.data);

        if (response.data.length > 0) {
          setJobTitle(response.data[0].job?.job_title || 'Job Title');
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
      }
    };

    fetchApplications();
  }, [jobId]);

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      await axios.put(
        `https://recruitment-5dyc.onrender.com/api/applications/${applicationId}/status`,
        null,
        {
          params: { status: newStatus },
        }
      );
      setApplications(prev =>
        prev.map(app =>
          app.id === applicationId ? { ...app, status: newStatus } : app
        )
      );
    } catch (error) {
      console.error('Error updating application status:', error);
    }
  };

  const handleFilterChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillInputChange = (e) => {
    setSkillInput(e.target.value);
};

    const handleAddSkill = (e) => {
        e.preventDefault();
        const skill = skillInput.trim();
        if (skill && !filters.skill.includes(skill)) {
            setFilters((prev) => ({
            ...prev,
            skill: [...prev.skill, skill],
            }));
        }
        setSkillInput('');
    };

    const handleRemoveSkill = (skillToRemove) => {
        setFilters((prev) => ({
            ...prev,
            skill: prev.skill.filter((s) => s !== skillToRemove),
        }));
    };

  const handleDownloadExcel = () => {
    const dataToExport = filteredApplications.map(app => {
        const student = app.student || {};
        const user = student.user || {};
        const job = app.job || {};

        return {
        'Application ID': app.id,
        'Full Name': student.fullName || '',
        'Email': user.email || '',
        'Username': user.username || '',
        'Branch': student.branch || '',
        'Skills': student.skills || '',
        'Bio': student.bio || '',
        'Resume Link': student.resumeLink || 'Not Provided',
        'Status': app.status || '',
        'Applied At': new Date(app.appliedAt).toLocaleString(),
        'Recruiter Name': job.name || '',
        'Recruiter Email': job.email || '',
        'Recruiter Phone': job.phone || '',
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Applications');

    const excelBuffer = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'array',
    });

    const blob = new Blob([excelBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });

    saveAs(blob, `Applications_${jobTitle || 'Job'}.xlsx`);
  };


  const uniqueBranches = Array.from(
    new Set(
      applications
        .map(app => app.student?.branch?.trim())
        .filter(Boolean)
    )
  );

  const filteredApplications = applications.filter(app => {
    const matchesStatus = filters.status ? app.status === filters.status : true;

    const skillArray = Array.isArray(app.student?.skills)
      ? app.student.skills
      : typeof app.student?.skills === 'string'
      ? app.student.skills.split(',').map(s => s.trim())
      : [];

    const matchesSkill = filters.skill.length > 0
    ? filters.skill.some(filterSkill =>
        skillArray.some(appSkill =>
            appSkill.toLowerCase().includes(filterSkill.toLowerCase())
        )
        )
    : true;

    const matchesBranch = filters.branch
      ? app.student?.branch?.toLowerCase() === filters.branch.toLowerCase()
      : true;

    const matchesResume =
      filters.hasResume === 'true'
        ? !!app.student?.resumeLink
        : filters.hasResume === 'false'
        ? !app.student?.resumeLink
        : true;

    return matchesStatus && matchesSkill && matchesBranch && matchesResume;
  });

  return (
    <div className="applications-list-container">
      <button className="back-button" onClick={() => navigate('/recruiterdashboard')}>
        &larr; Back to Dashboard
      </button>

      <h1 className="applications-title">Applications for "{jobTitle}"</h1>

      <div className="applications-layout">
        {/* Sidebar filters */}
        <div className="filters-sidebar">
          <h3 className="filters-title">Filter Applications</h3>

          <label>Status</label>
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="PENDING">Pending</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <label>Skills</label>
            <form onSubmit={handleAddSkill} className="skill-input-form">
            <input
                type="text"
                placeholder="Type a skill and press Enter"
                value={skillInput}
                onChange={handleSkillInputChange}
                className="skill-input"
            />
            </form>
            <div className="skill-tags">
            {filters.skill.map((skill) => (
                <span key={skill} className="skill-tag-app">
                {skill}
                <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="remove-skill-button"
                >
                    x
                </button>
                </span>
            ))}
            </div>


          <label>Branch</label>
          <select name="branch" value={filters.branch} onChange={handleFilterChange}>
            <option value="">All</option>
            {uniqueBranches.map(branch => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>

          <label>Has Resume</label>
          <select name="hasResume" value={filters.hasResume} onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
          <button className="download-button" onClick={handleDownloadExcel}>
            Download Excel 📥
          </button>
        </div>

        {/* Applications grid */}
        <div className="applications-grid">
          {filteredApplications.length === 0 ? (
            <p className="no-applications-message">No applications match the filters.</p>
          ) : (
            filteredApplications.map(app => {
              if (!app.student || !app.student.user) return null;
              return (
                <ApplicationDetailsCard
                  key={app.id}
                  application={app}
                  onStatusUpdate={handleStatusUpdate}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default JobApplicationList;
