import { memoSchema } from "../schemas/memo";
import { z } from "zod";

type MemoType = z.infer<typeof memoSchema>;

const MemoList = ({ memos, deleteMemo }: { memos: MemoType[]; deleteMemo: (id: number) => void }) => {
  if (memos.length === 0) {
    return <p className="text-center text-gray-500">No memos found</p>;
  }

  return (
    <div className="space-y-4">
      {memos.map((memo) => (
        <div
          key={memo.id}
          className="p-4 bg-white rounded-lg shadow-md border-l-4"
        >
          <h3 className="text-lg font-bold">{memo.title}</h3>
          <p className="text-sm text-gray-600">
            <strong>Category: </strong>{memo.category}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Priority: </strong>{memo.priority}
          </p>
          <p className="mt-2">{memo.description}</p>

          <button onClick={() => deleteMemo(memo.id)} className="text-red-500 cursor-pointer transition hover:text-red-700">🗑️ Delete</button>
        </div>
      ))}
    </div>
  );
};

export default MemoList;
