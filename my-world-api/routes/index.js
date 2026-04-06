var express = require('express');
var router = express.Router();
var log4js = require('log4js');

var log = log4js.getLogger('index');
/* GET home page. */
router.get('/', function(req, res, next) {
    res.render('index', { title: 'Express' });
    log.info('I\'m here to report.');

});
module.exports = router;
