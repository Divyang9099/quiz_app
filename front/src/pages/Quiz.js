import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const nav = useNavigate();

  useEffect(() => {
    axios.get('https://quiz-app-kthm.onrender.com/api/questions')
      .then(res => setQuestions(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAnswer = (optIdx) => {
    if (optIdx === questions[index].answer) setScore(s => s + 1);

    if (index + 1 < questions.length) {
      setIndex(i => i + 1);
    } else {
      nav('/result', { state: { score: score + (optIdx === questions[index].answer ? 1 : 0), total: questions.length } });
    }
  };

  if (!questions.length) return <p>Loading questions…</p>;

  const q = questions[index];
  return (
    <div className="card">
      <h2>Q{index + 1}. {q.question}</h2>
      <ul className="options">
        {q.options.map((opt, idx) => (
          <li key={idx}>
            <button onClick={() => handleAnswer(idx)}>{opt}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}