// backend/src/controllers/teamController.js
const { Team, Employee, EmployeeTeam, Log } = require('../models');

async function listTeams(req, res) {
  const orgId = req.user.organisation_id;
  const teams = await Team.find({
    where: { organisation_id: orgId },
    include: [{ model: Employee, through: { attributes: [] } }]
  });
  return res.json(teams);
}

async function createTeam(req, res) {
  const orgId = req.user.organisation_id;
  const { name, description } = req.body;
  const team = await Team.create({ name, description, organisation_id: orgId });
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'team_created',
    meta: { teamId: team.id, name }
  });
  return res.status(201).json(team);
}

async function updateTeam(req, res) {
  const orgId = req.user.organisation_id;
  const id = req.params.id;
  const team = await Team.find({ where: { id, organisation_id: orgId } });
  if (!team) return res.status(404).json({ message: 'Team not found' });
  await team.update(req.body);
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'team_updated',
    meta: { teamId: id }
  });
  return res.json(team);
}

async function deleteTeam(req, res) {
  const orgId = req.user.organisation_id;
  const id = req.params.id;
  const team = await Team.find({ where: { id, organisation_id: orgId } });
  if (!team) return res.status(404).json({ message: 'Team not found' });
  await team.destroy();
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'team_deleted',
    meta: { teamId: id }
  });
  return res.json({ message: 'Deleted' });
}

async function assignEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;

  const team = await Team.findOne({ where: { id: teamId, organisation_id: orgId } });
  const employee = await Employee.find({ where: { id: employeeId, organisation_id: orgId } });
  if (!team || !employee) return res.status(400).json({ message: 'Invalid team/employee' });
  await EmployeeTeam.create({ team_id: teamId, employee_id: employeeId }).catch(()=>{});
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'employee_assigned_to_team',
    meta: { employeeId, teamId }
  });
  return res.json({ message: 'Assigned' });
}

async function unassignEmployee(req, res) {
  const orgId = req.user.organisation_id;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;
  await EmployeeTeam.get({ where: { team_id: teamId, employee_id: employeeId } });
  await Log.create({
    organisation_id: orgId,
    user_id: req.user.id,
    action: 'employee_unassigned_from_team',
    meta: { employeeId, teamId }
  });
  return res.json({ message: 'Unassigned' });
}

module.exports = { listTeams, createTeam, updateTeam, deleteTeam, assignEmployee, unassignEmployee };
