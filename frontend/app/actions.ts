"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { API_URL, Task } from "@/lib/api";

async function send(url: string, method: string, body?: object) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
}

export async function createTask(formData: FormData) {
  await send(API_URL, "POST", {
    title: formData.get("title"),
    description: formData.get("description"),
    completed: false,
  });
  revalidatePath("/");
}

export async function updateTask(id: number, formData: FormData) {
  await send(`${API_URL}/${id}`, "PUT", {
    title: formData.get("title"),
    description: formData.get("description"),
    completed: formData.get("completed") === "on",
  });
  revalidatePath("/");
  redirect("/");
}

export async function toggleTask(task: Task) {
  await send(`${API_URL}/${task.id}`, "PUT", { ...task, completed: !task.completed });
  revalidatePath("/");
}

export async function deleteTask(id: number) {
  await send(`${API_URL}/${id}`, "DELETE");
  revalidatePath("/");
}