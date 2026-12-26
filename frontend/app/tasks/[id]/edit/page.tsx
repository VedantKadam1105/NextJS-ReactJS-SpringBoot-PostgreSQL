import { notFound } from "next/navigation";
import { API_URL, Task } from "@/lib/api";
import { updateTask } from "@/app/actions";

export default async function EditTask({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`${API_URL}/${id}`, { cache: "no-store" });
  if (!res.ok) notFound();
  const task: Task = await res.json();

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 16 }}>
      <h1>Edit task</h1>
      <form action={updateTask.bind(null, task.id)} style={{ display: "grid", gap: 8 }}>
        <input name="title" defaultValue={task.title} required maxLength={100} />
        <input name="description" defaultValue={task.description ?? ""} maxLength={500} />
        <label>
          <input type="checkbox" name="completed" defaultChecked={task.completed} /> Completed
        </label>
        <button type="submit">Save</button>
      </form>
    </main>
  );
}