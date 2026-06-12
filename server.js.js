const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const ticketRoutes = require('./routes/ticketRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', ticketRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Support Ticket API',
    endpoints: {
      create: 'POST /api/tickets',
      getAll: 'GET /api/tickets',
      getOne: 'GET /api/tickets/:id',
      updateStatus: 'PUT /api/tickets/:id/status',
      delete: 'DELETE /api/tickets/:id'
    }
  });
});

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database connected successfully');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Unable to connect to database:', err);
  });