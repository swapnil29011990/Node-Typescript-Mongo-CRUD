import { Router } from 'express';
import { createEmployee, deleteEmployee, getAllEmployees, getEmployeeByBookId, patchEmployee, updateEmployee } from '../controllers/employeeController';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management APIs
 */

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     tags: [Employees]
 *     responses:
 *       200:
 *         description: List of employees
 */
router.get('/', getAllEmployees);

/**
 * @swagger
 * /api/employees/book/{book_id}:
 *   get:
 *     summary: Get employees by book_id
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: book_id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Employees with given book_id
 *       404:
 *         description: No employees found for this book_id
 */
router.get('/book/:book_id', getEmployeeByBookId);

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create a new employee (limited fields)
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - book_id
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               position:
 *                 type: string
 *               book_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Employee created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', createEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Replace an employee document
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - book_id
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               position:
 *                 type: string
 *               book_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Employee updated
 *       404:
 *         description: Employee not found
 */
router.put('/:id', updateEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   patch:
 *     summary: Partially update an employee (single or few fields)
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               position:
 *                 type: string
 *               book_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Employee partially updated
 *       404:
 *         description: Employee not found
 */
router.patch('/:id', patchEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Delete an employee
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Employee deleted
 *       404:
 *         description: Employee not found
 */
router.delete('/:id', deleteEmployee);

export default router;

