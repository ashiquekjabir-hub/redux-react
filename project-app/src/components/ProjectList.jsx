import { useDispatch, useSelector } from 'react-redux';
import { deleteProject } from '../store/projectSlice';

export default function ProjectList() {
  const dispatch = useDispatch();
  const submissions = useSelector((state) => state.projects.submissions);

  if (submissions.length === 0) {
    return <p>No projects submitted yet.</p>;
  }

  return (
    <div style={{ display: 'grid', gap: 12, marginTop: 24, maxWidth: 520 }}>
      <h2>Submitted Projects ({submissions.length})</h2>
      {submissions.map((project) => (
        <article
          key={project.id}
          style={{ border: '1px solid #ccc', borderRadius: 8, padding: 14 }}
        >
          <strong>{project.title}</strong> — <span>{project.subject}</span>
          <div>By {project.studentName} · {project.submittedAt}</div>
          {project.summary && <p style={{ margin: '8px 0' }}>{project.summary}</p>}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              View Repository
            </a>
          )}
          <div style={{ marginTop: 8 }}>
            <button type="button" onClick={() => dispatch(deleteProject(project.id))}>
              Remove
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}