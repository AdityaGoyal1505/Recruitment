import React from 'react';
import { Download } from 'lucide-react';
import './ApplicationDetailCard.css';

function ApplicationDetailsCard({ application, onStatusUpdate }) {
  const { id: applicationId, status } = application;
  const student = application.student || {};

  const studentName = student.fullName || 'N/A';
  const studentEmail = student.user?.email || 'N/A';
  const studentDescription = student.bio || 'No bio provided.';
  const resumeUrl = student.resumeLink;
  const studentBranch = student.branch || 'N/A';
  const studentSkills = student.skills || 'N/A';

  const getStatusClass = (currentStatus) => {
    const statusKey = (currentStatus || 'PENDING').toUpperCase();
    switch (statusKey) {
      case 'SELECTED': return 'status-selected';
      case 'REJECTED': return 'status-rejected';
      case 'PENDING': return 'status-pending';
      default: return '';
    }

  };

  return (
    <div className={`application-details-card ${getStatusClass(status)}`}>
      {/* Header */}
      <div className="applicant-header">
        <h3 className="applicant-name">{studentName}</h3>
        <p className="applicant-email">{studentEmail}</p>
      </div>

      {/* Main Info */}
      <div className="applicant-info">
        <div className="bio-section">
          <h4>About the Applicant:</h4>
          <p className="bio-text">{studentDescription}</p>
          <p><strong>Branch:</strong> {studentBranch}</p>
          <p><strong>Skills:</strong> {studentSkills}</p>
        </div>

        {resumeUrl ? (
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="download-resume-button">
            <Download size={18} className="icon" /> Download Resume
          </a>
        ) : (
          <p className="no-resume-link">No resume link provided.</p>
        )}
      </div>

      {/* Status Display */}
      <div className="application-status">
        <span className="label">Current Status:</span>
        <span className={`status-badge ${getStatusClass(status)}`}>
          {status ? status : 'PENDING'}
        </span>
      </div>

      {/* Actions */}
      <div className="application-actions">
        {(!status || status?.toUpperCase() === 'PENDING') ? (
          <>
            <button
              className="button select-button"
              onClick={() => onStatusUpdate(applicationId, 'SELECTED')}
            >
              Select
            </button>
            <button
              className="button reject-button"
              onClick={() => onStatusUpdate(applicationId, 'REJECTED')}
            >
              Reject
            </button>
          </>
        ) : (
          <p>Application Reviewed</p>
        )}
      </div>
    </div>
  );
}

export default ApplicationDetailsCard;
