import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  startSubmission,
  submitProject,
  setSubmissionError,
  resetStatus,
} from '../store/projectSlice';

const SUBJECTS = [
  'Computer Science',
  'Physics',
  'Biology',
  'Economics',
  'Environmental Studies',
];

export default function ProjectForm() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.projects);

  const [form, setForm] = useState({
    studentName: '',
    subject: SUBJECTS[0],
    title: '',
    repoUrl: '',
    summary: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'submitted') {
      dispatch(resetStatus());
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.studentName.trim() || !form.title.trim()) {
      dispatch(setSubmissionError('Student name and project title are required.'));
      return;
    }

    dispatch(startSubmission());

    // Simulate an async API call before committing to Redux state
    setTimeout(() => {
      dispatch(submitProject(form));
      setForm({
        studentName: '',
        subject: form.subject,
        title: '',
        repoUrl: '',
        summary: '',
      });
    }, 300);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
      <label>
        Student Name
        <input
          type="text"
          name="studentName"
          value={form.studentName}
          onChange={handleChange}
          placeholder="e.g., Ananya Nair"
          style={{ width: '100%', padding: 8 }}
        />
      </label>

      <label>
        Subject
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          style={{ width: '100%', padding: 8 }}
        >
          {SUBJECTS.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </label>

      <label>
        Project Title
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g., Smart Campus Energy Monitor"
          style={{ width: '100%', padding: 8 }}
        />
      </label>

      <label>
        Repository / Demo URL
        <input
          type="url"
          name="repoUrl"
          value={form.repoUrl}
          onChange={handleChange}
          placeholder="https://github.com/example/project"
          style={{ width: '100%', padding: 8 }}
        />
      </label>

      <label>
        Summary
        <textarea
          name="summary"
          rows={3}
          value={form.summary}
          onChange={handleChange}
          placeholder="Brief overview of your methodology and results"
          style={{ width: '100%', padding: 8 }}
        />
      </label>

      <button type="submit" disabled={status === 'submitting'} style={{ padding: 10 }}>
        {status === 'submitting' ? 'Submitting...' : 'Submit Project'}
      </button>

      {error && <p style={{ color: 'crimson', margin: 0 }}>{error}</p>}
      {status === 'submitted' && (
        <p style={{ color: 'seagreen', margin: 0 }}>Project submitted to Redux store.</p>
      )}
    </form>
  );
}