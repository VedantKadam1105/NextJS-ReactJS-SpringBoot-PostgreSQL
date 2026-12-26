import { notFound } from "next/navigation";
import { API_URL, Task } from "@/lib/api";
import { updateTask } from "@/app/actions";
import Link from "next/link";
import SubmitButton from "@/components/SubmitButton";

export default async function EditTask({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`${API_URL}/${id}`, { cache: "no-store" });
  if (!res.ok) notFound();
  const task: Task = await res.json();

    return (
    <main className="container">
      <h1>Edit task</h1>
      <p className="subtitle">Task #{task.id}</p>
      <form action={updateTask.bind(null, task.id)} className="card form">
        <input type="text" name="title" defaultValue={task.title} required maxLength={100} />
        <input type="text" name="description" defaultValue={task.description ?? ""} maxLength={500} />
        <label>
          <input type="checkbox" name="completed" defaultChecked={task.completed} /> Completed
        </label>
        <div className="actions">
          <SubmitButton label="Save" pendingLabel="Saving..." className="primary" />
          <Link href="/" className="btn">Cancel</Link>
        </div>
      </form>
    </main>
  );
}