require('./app_server/models/db');
require('./app_server/models/travlr');

const cors = require('cors');

const apiRouter = require('./app_api/routes/index');

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const indexRouter = require('./app_server/routes/index');

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api', apiRouter);

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(express.static(path.join(__dirname)));

app.use('/', indexRouter);

const port = 3000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});