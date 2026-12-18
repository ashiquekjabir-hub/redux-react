import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';

export default function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Project Submission Portal</h1>
      <ProjectForm />
      <ProjectList />
    </main>
  );
}