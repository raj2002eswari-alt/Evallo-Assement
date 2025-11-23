module.exports = (sequelize, DataTypes) => {
  return sequelize.define('organisation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
  }, {
    tableName: 'organisations',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });
};