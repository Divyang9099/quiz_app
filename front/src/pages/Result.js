import { useLocation, useNavigate } from 'react-router-dom';

export default function Result() {
  const { state } = useLocation();
  const nav = useNavigate();
  return (
    <div className="card">
      <h1>Quiz Finished!</h1>
      <h2>You scored {state.score} out of {state.total}</h2>
      <button onClick={() => nav('/')}>Restart</button>
    </div>
  );
}