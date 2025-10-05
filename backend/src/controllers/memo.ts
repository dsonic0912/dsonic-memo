import { type Request, type Response } from "express";
import { memoSchema } from "#schemas/memo.js";
import pool from "#db/db.js";

export const getAllMemos = async (req: Request, res: Response) => {
  const query = "SELECT * FROM memo";
  try {
    const result = await pool.query(query);
    const memos = memoSchema.array().parse(result.rows);
    res.status(200).json(memos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createMemo = async (req: Request, res: Response) => {
  const validatedData = memoSchema.omit({ id: true }).parse(req.body);

  const query = "INSERT INTO memo (title, priority, category, description) VALUES ($1, $2, $3, $4) RETURNING *";
  try {
    const result = await pool.query(query, [
      validatedData.title,
      validatedData.priority,
      validatedData.category,
      validatedData.description,
    ]);
    const memo = memoSchema.parse(result.rows[0]);
    res.status(201).json(memo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteMemo = async (req: Request, res: Response) => {
  const { id } = memoSchema.pick({ id: true }).parse(req.params);
  const query = "DELETE FROM memo WHERE id = $1";
  try {
    await pool.query(query, [id]);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
