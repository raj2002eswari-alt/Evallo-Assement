const Sequelize = require('sequelize');
const sequelize = require('../db');
const OrganisationModel = require('./organisation');
const UserModel = require('./user');
const EmployeeModel = require('./employee');
const TeamModel = require('./team');
const EmployeeTeamModel = require('./employeeTeam');
const LogModel = require('./log');

const Organisation = OrganisationModel(sequelize, Sequelize.DataTypes);
const User = UserModel(sequelize, Sequelize.DataTypes);
const Employee = EmployeeModel(sequelize, Sequelize.DataTypes);
const Team = TeamModel(sequelize, Sequelize.DataTypes);
const EmployeeTeam = EmployeeTeamModel(sequelize, Sequelize.DataTypes);
const Log = LogModel(sequelize, Sequelize.DataTypes);

// Associations
Organisation.hasMany(User, { foreignKey: 'organisation_id' });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' });
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Team, { foreignKey: 'organisation_id' });
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Employee.belongsToMany(Team, {
  through: EmployeeTeam,
  foreignKey: 'employee_id',
  otherKey: 'team_id'
});
Team.belongsToMany(Employee, {
  through: EmployeeTeam,
  foreignKey: 'team_id',
  otherKey: 'employee_id'
});

Organisation.hasMany(Log, { foreignKey: 'organisation_id' });
Log.belongsTo(Organisation, { foreignKey: 'organisation_id' });

User.hasMany(Log, { foreignKey: 'user_id' });
Log.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  Organisation,
  User,
  Employee,
  Team,
  EmployeeTeam,
  Log
};