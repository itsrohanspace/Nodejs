import { Request, Response } from "express";
import * as UserModel from "../models/user.model";

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await UserModel.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};

export const getUsers = async (_: Request, res: Response) => {
  const users = await UserModel.getAllUsers();
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await UserModel.getUserById(id);

  if (!user.length) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await UserModel.deleteUser(id);
  res.json({ message: "User deleted" });
};
