export default function TodoList() {
  const tasks = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Practice Coding" },
    { id: 3, task: "Build Project" },
    { id: 4, task: "Revise Concepts" }
  ];

  return (
    <div>
      <h2>Todo List</h2>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            {item.task}
            <button>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}