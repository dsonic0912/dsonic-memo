import { Router } from "express";
import { getAllMemos, createMemo, deleteMemo } from "#controllers/memo.js";

const memoRouter = Router();

memoRouter.get("/", getAllMemos);
memoRouter.post("/", createMemo);
memoRouter.delete("/:id", deleteMemo);

export default memoRouter
