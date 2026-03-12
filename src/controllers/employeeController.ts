import { Request, Response } from 'express';
import { Employee } from '../models/Employee';

export const getAllEmployees = async (_req: Request, res: Response) => {
  try {
    const employees = await Employee.find();
    return res.status(200).json(employees);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getEmployeeByBookId = async (req: Request, res: Response) => {
  try {
    const bookId = Number(req.params.book_id);
    if (Number.isNaN(bookId)) {
      return res.status(400).json({ message: 'book_id must be a number like 1, 2, 3, 4, 5' });
    }

    const employees = await Employee.find({ book_id: bookId });
    if (employees.length === 0) {
      return res.status(404).json({ message: 'No employees found for this book_id' });
    }
    return res.status(200).json(employees);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, email, position, book_id } = req.body;

    if (!name || !email || book_id === undefined) {
      return res.status(400).json({ message: 'name, email and book_id are required' });
    }

    const employee = await Employee.create({ name, email, position, book_id });
    return res.status(201).json(employee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, position, book_id } = req.body;

    if (!name || !email || book_id === undefined) {
      return res.status(400).json({ message: 'name, email and book_id are required' });
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      { name, email, position, book_id },
      { new: true, runValidators: true, overwrite: true }
    );

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json(employee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const patchEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json(employee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

