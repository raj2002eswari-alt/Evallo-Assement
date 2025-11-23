// backend/src/controllers/logController.js
const { Log } = require('../models');

async function listLogs(req, res) {
  const orgId = req.user.organisation_id;
  const logs = await Log.find({
    where: { organisation_id: orgId },
    order: [['timestamp', 'DESC']],
    limit: 500
  });
  return res.json(logs);
}

module.exports = { listLogs };
