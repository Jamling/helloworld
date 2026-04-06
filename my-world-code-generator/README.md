INSTALL:
    npm install -g gulp-cli
    npm install
    gulp build
    node index.js 

ORIGIN:
    https://github.com/mo4islona/node-blockly


TIPS:
1.blocked in npm install
  npm config set registry https://registry.npm.taobao.org
2.failed in SSL
  npm config set strict-ssl false
