"use client";
import { useEffect, useState } from "react";
import { api } from "./api";

const input =
  "px-3 py-2 rounded-md border border-line bg-white focus:outline-none focus:border-navy text-sm";

function NewsRow({ item, index, total, onSaved, onDelete, onMove }) {
  const [date, setDate] = useState(item.date);
  const [text, setText] = useState(item.text);
  const [state, setState] = useState("");
  const dirty = date !== item.date || text !== item.text;

  const save = async () => {
    setState("Saving…");
    try {
      const { item: saved } = await api(`/api/admin/news/${item.id}`, { method: "PUT", body: { date, text } });
      onSaved(saved);
      setState("Saved");
      setTimeout(() => setState(""), 1500);
    } catch (e) {
      setState(e.message);
    }
  };

  return (
    <li className="p-4 flex flex-col md:flex-row gap-3 md:items-start">
      <div className="flex md:flex-col gap-1 shrink-0">
        <button
          onClick={() => onMove(index, -1)}
          disabled={index === 0}
          className="w-8 h-8 rounded border border-line text-ink-muted hover:text-navy disabled:opacity-30"
          aria-label="Move up"
        >
          ↑
        </button>
        <button
          onClick={() => onMove(index, 1)}
          disabled={index === total - 1}
          className="w-8 h-8 rounded border border-line text-ink-muted hover:text-navy disabled:opacity-30"
          aria-label="Move down"
        >
          ↓
        </button>
      </div>
      <input value={date} onChange={(e) => setDate(e.target.value)} className={`${input} md:w-32`} aria-label="Date label" />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        className={`${input} flex-1 resize-y`}
        aria-label="Text"
      />
      <div className="flex md:flex-col gap-2 items-start shrink-0">
        <button
          onClick={save}
          disabled={!dirty}
          className="px-3 py-1.5 rounded-md bg-navy text-paper text-sm disabled:opacity-40"
        >
          Save
        </button>
        <button onClick={() => onDelete(item)} className="px-3 py-1.5 text-sm text-red-700 hover:underline">
          Delete
        </button>
        {state && <span className="text-xs text-ink-muted">{state}</span>}
      </div>
    </li>
  );
}

export default function NewsManager() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [date, setDate] = useState("");
  const [text, setText] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    api("/api/admin/news")
      .then((d) => setItems(d.news))
      .catch((e) => setError(e.message));
  }, []);

  const add = async (e) => {
    e.preventDefault();
    setAdding(true);
    setError("");
    try {
      const { item } = await api("/api/admin/news", { method: "POST", body: { date, text } });
      setItems((xs) => [item, ...xs]);
      setDate("");
      setText("");
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete this News item?\n\n${item.date}: ${item.text}`)) return;
    try {
      await api(`/api/admin/news/${item.id}`, { method: "DELETE" });
      setItems((xs) => xs.filter((x) => x.id !== item.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const move = async (index, dir) => {
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(index + dir, 0, moved);
    const before = items;
    setItems(next);
    try {
      await api("/api/admin/news/reorder", { method: "POST", body: { ids: next.map((x) => x.id) } });
    } catch (err) {
      setItems(before);
      setError(err.message);
    }
  };

  return (
    <section>
      <h1 className="text-2xl font-serif font-bold text-navy">News</h1>
      <p className="text-sm text-ink-muted mb-6">
        The News list on your home page, shown top to bottom in this order. Changes go live as soon as you save.
      </p>

      <form onSubmit={add} className="bg-paper border border-line rounded-lg p-4 mb-6 flex flex-col md:flex-row gap-3">
        <input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Jan 2027"
          required
          className={`${input} md:w-32`}
          aria-label="New item date label"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What happened…"
          required
          rows={2}
          className={`${input} flex-1 resize-y`}
          aria-label="New item text"
        />
        <button
          type="submit"
          disabled={adding}
          className="px-4 py-2 rounded-md bg-navy text-paper text-sm font-medium self-start disabled:opacity-60"
        >
          {adding ? "Adding…" : "+ Add to top"}
        </button>
      </form>

      {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3 mb-4">{error}</p>}
      {!items && !error && <p className="text-sm text-ink-muted">Loading…</p>}
      {items && (
        <ul className="bg-paper border border-line rounded-lg divide-y divide-line">
          {items.map((item, i) => (
            <NewsRow
              key={item.id}
              item={item}
              index={i}
              total={items.length}
              onSaved={(saved) => setItems((xs) => xs.map((x) => (x.id === saved.id ? saved : x)))}
              onDelete={remove}
              onMove={move}
            />
          ))}
          {items.length === 0 && <li className="p-6 text-sm text-ink-muted text-center">No News items. The section is hidden.</li>}
        </ul>
      )}
    </section>
  );
}
