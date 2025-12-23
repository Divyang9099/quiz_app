import { useNavigate } from 'react-router-dom';

export default function Home() {
  const nav = useNavigate();
  return (
    <div className="card">
      <h1>Welcome to the Quiz</h1>
      <button onClick={() => nav('/quiz')}>Start Quiz</button>
    </div>
  );
}