let express = require('express');
let log4js = require('log4js');
let path = require('path');
let cookieParser = require('cookie-parser');

let fs = require('fs');

let baseEnv = require('./runtime.js');
baseEnv.initEnv();

let log = log4js.getLogger("app");

let app = express();
app.use(log4js.connectLogger(log4js.getLogger("http"), { level: 'auto' }));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

var indexRouter = require('./routes/index');
var hwUserRouter = require('./routes/mcuser');
var hwSchoolRouter = require('./routes/mcschool');
var hwCodeRouter = require('./routes/mccode');
var hwServerRouter = require('./routes/mcserver');

app.all('/*', function (req, res, next){
    if (req.method == 'POST') {
        log.info(req.url +'\t' + JSON.stringify(req.body));
        next();
    }
    else{
        log.debug(req.url +'\t' + 'I see you here.');
        res.json({'status': 500, 'msg':'only support post requests.'});
    }

});

function logErrors(err, req, res, next) {
    console.error(err);
    log.error(req.url + '\t' + JSON.stringify(req.body) + '\t' + err);
    res.json({'status':500, 'error':err});
}

app.use('/hwcraft/user', hwUserRouter);
app.use('/hwcraft/schools', hwSchoolRouter);
app.use('/hwcraft/code', hwCodeRouter);
app.use('/hwcraft/server', hwServerRouter);
app.use('/', indexRouter);
app.use(logErrors);

module.exports = app;
