import { Link } from 'react-router-dom';
import { tasks } from './tasks';

const TaskList = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Danh sách công việc</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;