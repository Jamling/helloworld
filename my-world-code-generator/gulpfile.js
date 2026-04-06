'use strict';

let gulp = require('gulp'),
  replace = require('gulp-replace'),
  insert = require('gulp-insert');

var document = `\nglobal.JSDOM = require('jsdom').JSDOM;
global.window = (new JSDOM()).window;
global.document = window.document;
global.DOMParser = window.DOMParser;
global.Element = window.Element;
`;


function blockly() {
  return gulp.src('lib/blockly_compressed.js')
    .pipe(replace(/goog\.global\s*=\s*this;/, 'goog.global=global;'))
    .pipe(insert.wrap(`
      ${document}
      module.exports = (function(){ // `,
      //....ORIGINAL CODE....
      `Blockly.goog=goog;return Blockly;
      })()`))
    .pipe(gulp.dest('gulps'))
}



function blocks() {
  return gulp.src('lib/blocks_compressed.js')
    .pipe(insert.wrap(`
        module.exports = function(Blockly){
          Blockly.Blocks={};`,
      //....ORIGINAL CODE....
      `return Blockly.Blocks;
        }`))
    .pipe(gulp.dest('gulps'))
}

function js() {
  return gulp.src('lib/javascript_compressed.js')
      .pipe(insert.wrap('module.exports = function(Blockly){', 'return Blockly.JavaScript;}'))
      .pipe(gulp.dest('gulps'))
}

function customblocks() {
  return gulp.src('lib/customblocks.js')
    .pipe(insert.wrap('module.exports = function(Blockly){', 'return Blockly.Blocks;}'))
    .pipe(gulp.dest('gulps'))

}

function customblocks_javascript() {
  return gulp.src('lib/customblocks-javascript-generator.js')
    .pipe(insert.wrap('module.exports = function(Blockly){', 'return Blockly.JavaScript;}'))
    .pipe(gulp.dest('gulps'))
}

function msg() {
  return gulp.src('lib/zh-hans.js')
    .pipe(replace(/goog\.[^\n]+/g, ''))
    .pipe(insert.wrap('var Blockly = {}; Blockly.Msg={};  module.exports = function(){ ', '\nreturn Blockly.Msg;}'))
    .pipe(gulp.dest('gulps/i18n/'))
}

function custom_msg() {
  return gulp.src('lib/customblocks_msg.js')
    .pipe(replace(/goog\.[^\n]+/g, ''))
    .pipe(insert.wrap('module.exports = function(Blockly){ ', '\nreturn Blockly.Msg;}'))
    .pipe(gulp.dest('gulps/i18n/'))
}

function google_msg() {
  return gulp.src('lib/google-zh-hans.js')
    .pipe(replace(/goog\.[^\n]+/g, ''))
    .pipe(insert.wrap('module.exports = function(Blockly){ ', '\nreturn Blockly.Msg;}'))
    .pipe(gulp.dest('gulps/i18n/'))
}

exports.build = gulp.series(
  blockly,
  blocks,
  js,
  customblocks,
  customblocks_javascript,
  custom_msg,
  google_msg,
  msg
);
