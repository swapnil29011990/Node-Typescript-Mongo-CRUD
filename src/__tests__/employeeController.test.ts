import { Request, Response } from 'express';
import { getEmployeeByBookId, createEmployee } from '../controllers/employeeController';
import { Employee } from '../models/Employee';

jest.mock('../models/Employee');

const mockedEmployee = Employee as jest.Mocked<typeof Employee>;

const createMockResponse = () => {
  const res = {} as Partial<Response>;
  res.status = jest.fn().mockReturnValue(res as Response);
  res.json = jest.fn().mockReturnValue(res as Response);
  res.send = jest.fn().mockReturnValue(res as Response);
  return res as Response;
};

describe('Employee controller', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('getEmployeeByBookId returns 400 for invalid book_id', async () => {
    const req = { params: { book_id: 'abc' } } as unknown as Request;
    const res = createMockResponse();

    await getEmployeeByBookId(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'book_id must be a number like 1, 2, 3, 4, 5',
    });
  });

  it('getEmployeeByBookId returns 404 when no employees found', async () => {
    const req = { params: { book_id: '1' } } as unknown as Request;
    const res = createMockResponse();

    mockedEmployee.find.mockResolvedValueOnce([]);

    await getEmployeeByBookId(req, res);

    expect(mockedEmployee.find).toHaveBeenCalledWith({ book_id: 1 });
    expect(res.status).toHaveBeenCalledWith(404);
  });

  it('createEmployee validates required fields', async () => {
    const req = { body: { name: 'John' } } as unknown as Request;
    const res = createMockResponse();

    await createEmployee(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'name, email and book_id are required',
    });
  });

  it('createEmployee creates employee when valid', async () => {
    const body = { name: 'John', email: 'john@example.com', book_id: 1 };
    const req = { body } as unknown as Request;
    const res = createMockResponse();

    const created = { _id: '1', ...body };
    mockedEmployee.create.mockResolvedValueOnce(created as any);

    await createEmployee(req, res);

    expect(mockedEmployee.create).toHaveBeenCalledWith({
      name: 'John',
      email: 'john@example.com',
      position: undefined,
      book_id: 1,
    });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(created);
  });
});

