import { useState } from "react";
import { memoSchema, memoFormSchema } from "../schemas/memo";
import { z } from "zod";

type MemoType = z.infer<typeof memoSchema>;
type MemoFormType = z.infer<typeof memoFormSchema>;

export const MemoForm = ({
  memos,
  setMemos,
}: {
  memos: MemoType[];
  setMemos: (memo: MemoType[]) => void;
}) => {
  const [formData, setFormData] = useState<MemoFormType>({
    title: "",
    priority: "High",
    category: "Work",
    description: "",
  });
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validatedData = memoFormSchema.safeParse(formData);
    if (!validatedData.success) {
      const errors = validatedData.error.issues;
      console.log(errors);
      return;
    }

    const res = await fetch("http://localhost:3000/memos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedData.data),
    });

    if (!res.ok) {
      throw new Error("Failed to create memo");
    }

    const resData = await res.json();
    const validatedResData = memoSchema.safeParse(resData);
    if (!validatedResData.success) {
      const errors = validatedResData.error.issues;
      console.log(errors);
      return;
    }

    const newMemos = [...memos, validatedResData.data];
    setMemos(newMemos);
    setFormData({
      title: "",
      priority: "High",
      category: "Work",
      description: "",
    });
  };

  return (
    <>
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 hover:border-purple-300 transition mb-4"
      >
        {isFormVisible ? "Hide Form" : "Add New Memo"}
      </button>
      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label htmlFor="title" className="block font-semibold">
              Title
            </label>
            <input
              name="title"
              type="text"
              className="w-full p-2 border rounded-lg"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="priority" className="block font-semibold">
              Priority
            </label>
            <select
              name="priority"
              className="w-full p-2 border rounded-lg"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="High">🔴 High</option>
              <option value="Meium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="category" className="block font-semibold">
              Category
            </label>
            <select
              name="category"
              className="w-full p-2 border rounded-lg"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Work">🏢 Work</option>
              <option value="Personal">🏠 Personal</option>
              <option value="Ideas">💡 Ideas</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block font-semibold">
              Description
            </label>
            <textarea
              name="description"
              className="w-full p-2 border rounded-lg"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>
          <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover:bg-purple-600">
            Add Memo
          </button>
        </form>
      )}
    </>
  );
};

export default MemoForm;
