const logger = require('./utils/LogHelper').logger;

logger.log('error', 'hello', { message: 'world' });

const Blockly = require('./gulps/blockly_compressed');

Blockly.setLocale = function(locale) {
  Blockly.Msg = Object.assign(locale, Blockly.Msg);
  Blockly.Msg = Blockly.Msg();
}

Blockly.setLocale(require('./gulps/i18n/zh-hans'))

require('./gulps/i18n/customblocks_msg')(Blockly);
require('./gulps/i18n/google-zh-hans')(Blockly);

Blockly.Blocks = Object.assign(Blockly.Blocks, require('./gulps/blocks_compressed')(Blockly));

require('./gulps/javascript_compressed')(Blockly);

require('./gulps/customblocks')(Blockly);
require('./gulps/customblocks-javascript-generator.js')(Blockly);
require('./gulps/customblocks-javascript-generator.js')(Blockly);

const express = require('express')
const bodyParser = require('body-parser')
const app = express()


app.use(bodyParser.json({limit: '50mb'}))
app.use(bodyParser.urlencoded({limit: '50mb', extended: true}));

const port = 3000

app.post('/', (req, res) => {

  let body = req.body;
  logger.info(JSON.stringify(body));
  let xmlText = body['xmlText'];

  const t1 = new Date().getTime();
  try {
      var xml = Blockly.Xml.textToDom(xmlText);
  }
  catch (e) {
    logger.error(e);
    res.send(e);
    return ;
  }

  var workspace = new Blockly.Workspace();
  Blockly.Xml.domToWorkspace(xml, workspace);
  var code = Blockly.JavaScript.workspaceToCode(workspace);
  
  const t2 = new Date().getTime();

  logger.info(JSON.stringify(code));
  logger.info('time cost:' + (t2 - t1));
  res.send(code);

});

app.listen(port, () => logger.info(`Example app listening on port ${port}!`))
