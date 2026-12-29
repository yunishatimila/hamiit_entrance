"use client";

import { useEffect, useState } from "react";
import { Check, ListTodo, Plus, Trash2 } from "lucide-react";

interface TodoItem {
  id: string;
  text: string;
  tag: string;
  done: boolean;
}

const DEFAULT_TODOS: TodoItem[] = [
  { id: "t-1", text: "Solve 20 IOE Calculus limit MCQs", tag: "IOE", done: true },
  { id: "t-2", text: "Review Human Heart & Cardiac Cycle notes", tag: "CEE", done: false },
  { id: "t-3", text: "Take IOE Pulchowk Model Set #1", tag: "IOE", done: false },
];

const TAGS = ["IOE", "CEE", "IOST", "CMAT", "Nursing", "Daily"];

export function StudyTodoList() {
  const [todos, setTodos] = useState<TodoItem[]>(DEFAULT_TODOS);
  const [text, setText] = useState("");
  const [tag, setTag] = useState("IOE");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hamiit_study_todos");
      if (saved) setTodos(JSON.parse(saved));
    } catch {
      // Ignore storage error
    }
  }, []);

  const persist = (next: TodoItem[]) => {
    setTodos(next);
    try {
      localStorage.setItem("hamiit_study_todos", JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    persist([
      { id: `t-${Date.now()}`, text: text.trim(), tag, done: false },
      ...todos,
    ]);
    setText("");
  };

  const toggleTodo = (id: string) => {
    persist(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTodo = (id: string) => {
    persist(todos.filter((t) => t.id !== id));
  };

  const doneCount = todos.filter((t) => t.done).length;
  const pct = todos.length > 0 ? Math.round((doneCount / todos.length) * 100) : 0;

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ListTodo className="h-5 w-5 text-[#25a6eb]" />
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Study To-Do List
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#10b981]">
          {doneCount}/{todos.length} completed ({pct}%)
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[#f3f4f6] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#10b981] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <form onSubmit={addTodo} className="flex flex-wrap gap-2">
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2 text-xs font-semibold text-[#374151] focus:border-[#25a6eb] focus:outline-none"
        >
          {TAGS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a study task (e.g. Revise Optics formulas)..."
          className="flex-1 min-w-[200px] rounded-xl border border-[#e5e7eb] px-3.5 py-2 text-sm text-[#111827] placeholder:text-[#9ca3af] focus:border-[#25a6eb] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e8bc4] transition"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </form>

      <div className="space-y-2">
        {todos.length === 0 ? (
          <p className="py-4 text-center text-xs text-[#9ca3af]">
            All caught up! Add your next study goal above.
          </p>
        ) : (
          todos.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#f3f4f6] bg-[#f9fafb] px-3.5 py-2.5 transition hover:border-[#e5e7eb]"
            >
              <button
                type="button"
                onClick={() => toggleTodo(item.id)}
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                    item.done
                      ? "border-[#10b981] bg-[#10b981] text-white"
                      : "border-[#d1d5db] bg-white"
                  }`}
                >
                  {item.done && <Check className="h-3.5 w-3.5" />}
                </span>
                <span
                  className={`text-sm truncate ${
                    item.done
                      ? "line-through text-[#9ca3af]"
                      : "text-[#111827] font-medium"
                  }`}
                >
                  {item.text}
                </span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded-md bg-[#d3edfb]/70 px-2 py-0.5 text-[11px] font-semibold text-[#1e8bc4]">
                  {item.tag}
                </span>
                <button
                  type="button"
                  onClick={() => removeTodo(item.id)}
                  title="Delete task"
                  className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-[#fee2e2] hover:text-[#ef4444] transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
