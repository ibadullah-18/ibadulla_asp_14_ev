import './App.css'

function App() {
 const [tasks, setTasks] = useState([]);
  const projectId = 1;

  useEffect(() => {
    fetch(`http://localhost:5143/api/taskitems/project/${projectId}`)
      .then(res => res.json())
      .then(data => {
        setTasks(data.data); 
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App
