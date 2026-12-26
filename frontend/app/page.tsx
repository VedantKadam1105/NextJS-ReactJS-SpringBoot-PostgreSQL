import Link from "next/link";
import SubmitButton from "@/components/SubmitButton";
import { API_URL, Task } from "@/lib/api";
import { createTask, deleteTask, toggleTask } from "./actions";

export default async function Home() {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load tasks");
  const tasks: Task[] = await res.json();
  const done = tasks.filter((t) => t.completed).length;

  return (
    <main className="container">
      <h1>Tasks</h1>
      <p className="subtitle">{done} of {tasks.length} completed</p>

      <form action={createTask} className="card form">
        <input type="text" name="title" placeholder="Title" required maxLength={100} />
        <input type="text" name="description" placeholder="Description" maxLength={500} />
        <SubmitButton label="Add task" pendingLabel="Adding..." className="primary" />
      </form>

      {tasks.length === 0 && <p className="muted">No tasks yet. Add your first one above.</p>}

      <ul className="list">
        {tasks.map((task) => (
          <li key={task.id} className={`card ${task.completed ? "done" : ""}`}>
            <h3>{task.title}</h3>
            <p className="muted">{task.description}</p>
            <div className="actions">
              <form action={toggleTask.bind(null, task)}>
                <SubmitButton label={task.completed ? "Undo" : "Done"} pendingLabel="Saving..." />
              </form>
              <Link href={`/tasks/${task.id}/edit`} className="btn">Edit</Link>
              <form action={deleteTask.bind(null, task.id)}>
                <SubmitButton
                  label="Delete"
                  pendingLabel="Deleting..."
                  className="danger"
                  confirmMessage={`Delete "${task.title}"?`}
                />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}