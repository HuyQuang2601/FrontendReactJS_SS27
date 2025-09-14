import { useParams, useNavigate } from 'react-router-dom';
import { tasks } from './tasks';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return <h2 style={{ padding: '2rem' }}>Công việc không tồn tại.</h2>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{task.title}</h1>
      <p><strong>Mô tả:</strong> {task.description}</p>
      <button onClick={() => navigate(-1)} style={{ marginTop: '1rem' }}>
        Quay lại
      </button>
    </div>
  );
};

export default TaskDetail;