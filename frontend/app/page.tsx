import Link from "next/link";
import { API_URL, Task } from "@/lib/api";
import { createTask, deleteTask, toggleTask } from "./actions";

export default async function Home() {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load tasks");
  const tasks: Task[] = await res.json();

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 16 }}>
      <h1>Tasks</h1>

      <form action={createTask} style={{ display: "flex", gap: 8, margin: "16px 0" }}>
        <input name="title" placeholder="Title" required maxLength={100} />
        <input name="description" placeholder="Description" maxLength={500} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: 12 }}>
            <strong style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.title}
            </strong>
            <div>{task.description}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <form action={toggleTask.bind(null, task)}>
                <button>{task.completed ? "Undo" : "Done"}</button>
              </form>
              <Link href={`/tasks/${task.id}/edit`}>Edit</Link>
              <form action={deleteTask.bind(null, task.id)}>
                <button>Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}