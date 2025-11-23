// backend/src/index.js
const express = require('express');
const bodyParser = require('express').json;
require('dotenv').config();
const { sequelize } = require('./models');
const { Organisation, User, Employee, Team } = require('./models');

const authController = require('./controllers/authController');
const employeeController = require('./controllers/employeeController');
const teamController = require('./controllers/teamController');
const logController = require('./controllers/logController');
const { authMiddleware } = require('./middlewares/authMiddleware');

const app = express();
app.use(bodyParser());

// quick health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// auth
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// protect logout so we can log it
app.post('/api/auth/logout', authMiddleware, authController.logout);

// employees
app.get('/api/employees', authMiddleware, employeeController.listEmployees);
app.get('/api/employees/:id', authMiddleware, employeeController.getEmployee);
app.post('/api/employees', authMiddleware, employeeController.createEmployee);
app.put('/api/employees/:id', authMiddleware, employeeController.updateEmployee);
app.delete('/api/employees/:id', authMiddleware, employeeController.deleteEmployee);

// teams
app.get('/api/teams', authMiddleware, teamController.listTeams);
app.post('/api/teams', authMiddleware, teamController.createTeam);
app.put('/api/teams/:id', authMiddleware, teamController.updateTeam);
app.delete('/api/teams/:id', authMiddleware, teamController.deleteTeam);

// assignments
app.post('/api/teams/:teamId/assign', authMiddleware, teamController.assignEmployee);
app.post('/api/teams/:teamId/unassign', authMiddleware, teamController.unassignEmployee);

// logs (admin: any authenticated user for now)
app.get('/api/logs', authMiddleware, logController.listLogs);

// start
const port = process.env.PORT || 5000;
(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB ok');
    await sequelize.sync({ alter: true });
    app.listen(port, () => console.log(`Server listening on ${port}`));
  } catch (err) {
    console.error('Failed to start', err);
  }
})();

