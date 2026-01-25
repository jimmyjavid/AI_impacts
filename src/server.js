
/**
 * server.js
 * ----------------
 * Bootstrap-only file.
 * - Initializes Express
 * - Registers routes
 * - No business logic here
 */
// const config = require('./config');
const express = require('express');
const routes = require('./routes/webhook.routes');
const ui = require('../index.js');


const app = express();
//loads the UI
app.get('/javed-chatbot', (req, res) => {
  res.send(ui);
});


app.use(express.json());
app.use('/ChatBot', routes);

 const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Chat Bot service Running on ${PORT}`));
