import MemoForm from "./components/MemoForm";
import { useState, useEffect } from "react";
import { memoSchema } from "./schemas/memo";
import { z } from "zod";
import MemoList from "./components/MemoList";

type MemoType = z.infer<typeof memoSchema>;

const App = () => {
  const [memos, setMemos] = useState<MemoType[]>([]);

  useEffect(() => {
    const fetchMemos = async () => {
      const result = await fetch("http://localhost:3000/memos");

      if (!result.ok) {
        throw new Error("Failed to fetch memos");
      }

      const data = await result.json();
      const parsedData = memoSchema.array().safeParse(data);

      if (!parsedData.success) {
        const errors = parsedData.error.issues;
        console.log(errors);
        return;
      }

      setMemos(parsedData.data);
    };

    fetchMemos();
  }, [memos]);

  const deleteMemo = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this memo?"
    );
    if (!confirmDelete) return;

    const result = await fetch(`http://localhost:3000/memos/${id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      throw new Error("Failed to delete memo");
    }

    const validatedData = memoSchema.safeParse(result.json());
    if (!validatedData.success) {
      const errors = validatedData.error.issues;
      console.log(errors);
      return;
    }

    setMemos(memos.filter((memo) => memo.id !== id));
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">📝 dSonic Memo</h2>

      <MemoForm memos={memos} setMemos={setMemos} />
      <MemoList memos={memos} deleteMemo={deleteMemo} />
    </div>
  );
};

export default App;
