import React from 'react';
import { FieldData, AssessmentStatus, ElementTag } from '../types';

interface FieldCardProps {
  field: FieldData;
  assessmentStatus: AssessmentStatus;
  tag?: ElementTag;
  onClick: () => void;
}

const getStatusIndicator = (status: AssessmentStatus) => {
  switch (status) {
    case 'currently_captured':
      return (
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-captured)',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}
          title="Currently Captured"
        />
      );
    case 'needs_addition':
      return (
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-needs-addition)',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}
          title="Needs Addition"
        />
      );
    case 'edit_requested':
      return (
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-edit-requested)',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}
          title="Edit Requested"
        />
      );
    case 'investigation':
      return (
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-investigation)',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}
          title="Under Investigation"
        />
      );
    default:
      return null;
  }
};

const getTagDisplay = (tag?: ElementTag) => {
  if (!tag) return null;

  const getTagStyle = (tagType: ElementTag) => {
    switch (tagType) {
      case 'Required':
        return {
          backgroundColor: 'var(--color-needs-addition)',
          color: 'white'
        };
      case 'Optional':
        return {
          backgroundColor: 'var(--color-edit-requested)',
          color: 'white'
        };
      case 'Ignore':
        return {
          backgroundColor: 'var(--color-not-assessed)',
          color: 'white'
        };
      default:
        return {
          backgroundColor: '#F8F9FA',
          color: 'var(--color-not-assessed)'
        };
    }
  };

  return (
    <span
      style={{
        ...getTagStyle(tag),
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '10px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}
    >
      {tag}
    </span>
  );
};

const FieldCard: React.FC<FieldCardProps> = ({ field, assessmentStatus, tag, onClick }) => {
  const fieldName = field['Field Name'];

  return (
    <div
      className="card mb-sm"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        padding: 'var(--spacing-sm)',
        position: 'relative'
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Open details for ${fieldName}`}
    >
      {/* Status indicator in top right corner */}
      {assessmentStatus !== 'not_assessed' && (
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          zIndex: 1
        }}>
          {getStatusIndicator(assessmentStatus)}
        </div>
      )}

      <div style={{ paddingRight: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginBottom: tag ? '4px' : '0' }}>
          <h5 style={{
            margin: 0,
            fontSize: '14px',
            fontWeight: 500
          }}>
            {fieldName}
          </h5>
        </div>
        {tag && (
          <div>
            {getTagDisplay(tag)}
          </div>
        )}
      </div>
    </div>
  );
};

export default FieldCard;