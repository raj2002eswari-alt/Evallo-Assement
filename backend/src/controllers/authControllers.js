const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log } = require('../models');
require('dotenv').config();

async function register(req, res) {
  const { orgName, adminName, email, password } = req.body;
  if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  try {
    // create org
    const organisation = await Organisation.create({ name: orgName });
    const password_hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      organisation_id: organisation.id,
      name: adminName || 'Admin',
      email,
      password_hash
    });

    const token = jwt.sign({ userId: user.id, orgId: organisation.id }, process.env.JWT_SECRET);

    await Log.create({
      organisation_id: organisation.id,
      user_id: user.id,
      action: 'organisation_created',
      meta: { organisationId: organisation.id, created_by: user.id },
    });

    return res.status(201).json({ token, user: { id: user.id, email: user.email, organisation_id: organisation.id } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Registration failed', error: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET);

    await Log.create({
      organisation_id: user.organisation_id,
      user_id: user.id,
      action: 'user_logged_in',
      meta: {},
    });

    return res.json({ token, user: { id: user.id, email: user.email, organisation_id: user.organisation_id } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Login failed' });
  }
}

async function logout(req, res) {
  try {
    const userId = req.user?.id;
    const orgId = req.user?.organisation_id;
    await Log.create({ organisation_id: orgId, user_id: userId, action: 'user_logged_out'});
    return res.json({ message: 'Logged out (client should remove token)' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Logout error' });
  }
}

module.exports = { register, login, logout };

