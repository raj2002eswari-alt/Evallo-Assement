// backend/src/controllers/employeeController.js
const { Employee, Log, Team } = require('../models');

async function listEmployees(req, res) {
  const orgId = req.user.organisation_id;
  const employees = await Employee.find({
    where: { organisation_id: orgId },
    include: [{ model: Team, through: { attributes: [] } }]
  });
  return res.json(employees);
}

async function getEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const id = req.params.id;
  const employee = await Employee.find({
    where: { id, organisation_id: orgId },
    include: [{ model: Team, through: { attributes: [] } }]
  });
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  return res.json(employee);
}

async function createEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const { first_name, last_name, email, phone } = req.body;
  const employee = await Employee.create({ first_name, last_name, email, phone, organisation_id: orgId });
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'employee_created',
    meta: { employeeId: employee.id, first_name }
  });
  return res.status(201).json(employee);
}

async function updateEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const id = req.params.id;
  const { first_name, last_name, email, phone } = req.body;
  const employee = await Employee.findOne({ where: { id, organisation_id: orgId } });
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  await employee.update({ first_name, last_name, email, phone });
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'employee_updated',
    meta: { employeeId: id }
  });
  return res.json(employee);
}

async function deleteEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const id = req.params.id;
  const employee = await Employee.find({ where: { id, organisation_id: orgId } });
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  await employee.destroy();
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'employee_deleted',
    meta: { employeeId: id }
  });
  return res.json({ message: 'Deleted' });
}

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
