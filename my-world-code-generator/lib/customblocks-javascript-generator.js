/************************************************************************
 ## Blockly -> ScriptCraft Javascript Code generator
 Lauro Canonica: Original author (Devoxx4kids Lugano 2015.04)

 Contains the generator for the javascript used in scriptcraft


 The MIT License (MIT)

 Copyright (c) 2016 Walter Higgins

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all
 copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 SOFTWARE.

 ***/
"use strict";

Blockly.JavaScript['mainWithVar'] = function (block) {
    var a = Blockly.JavaScript.variableDB_.getName("player", Blockly.Variables.NAME_TYPE);
    var fname = block.getFieldValue('param');
    var statements_statements = Blockly.JavaScript.statementToCode(block, 'statements');
    var code = "command( '" + fname + "', function ( parameters, playe ) {\n";
    code = code + "var timeoutStop = new Date().getTime()+500;\n"; // set maximum run time for a script
    code = code + a + "=playe; \n";
    code = code + statements_statements;
    code = code + "});";
    return code;
};


Blockly.JavaScript['main'] = function (block) {
    var fname = block.getFieldValue('param');
    var statements_statements = Blockly.JavaScript.statementToCode(block, 'statements');
    var code = "command( '" + fname + "', function ( parameters, player ) {\n";
    code = code + "var timeoutStop = new Date().getTime()+500;\n"; // set maximum run time for a script
    code = code + statements_statements;
    code = code + "});";
    return code;
};

Blockly.JavaScript['drone'] = function (block) {
    var fname = block.getFieldValue('param');
    var statements_statements = Blockly.JavaScript.statementToCode(block, 'statements');
    var code = "command( '" + fname + "', function ( parameters, player ) {\nvar theDrone = new Drone(player);\ntheDrone.up();\ntheDrone.chkpt('start');\n";
    code = code + "var timeoutStop = new Date().getTime()+500;\n"; // set maximum run time for a script
    code = code + statements_statements;
    code = code + "});";
    return code;
};

Blockly.JavaScript['drone_move'] = function (block) {
    var dropdown_direction = block.getFieldValue('direction');
    var code = "theDrone." + dropdown_direction + ";\n";
    return code;
};

Blockly.JavaScript['materials'] = function (block) {
    var dropdown_material = block.getFieldValue('material');
    var code = "theDrone." + 'box(' + dropdown_material + ');\n';
    return code;
};

Blockly.JavaScript['animals'] = function (block) {
    var dropdown_animal = block.getFieldValue('animal');
    var code = "if (__plugin.bukkit) {\n        theDrone.getLocation().world.spawnEntity(theDrone.getLocation(), hw_entity.EntityType." + dropdown_animal + ");\n    }\n    if (__plugin.canary) {\n        var Canary = Packages.net.canarymod.Canary,\n            entityInstance = Canary.factory().entityFactory.newEntity('" + dropdown_animal + "', theDrone.getLocation());\n        entityInstance.spawn();\n    }";
    return code;
};

Blockly.JavaScript['rectangle'] = function (block) {
    var value_width = Blockly.JavaScript.valueToCode(block, 'width', Blockly.JavaScript.ORDER_ATOMIC);
    var value_lenght = Blockly.JavaScript.valueToCode(block, 'lenght', Blockly.JavaScript.ORDER_ATOMIC);
    var dropdown_material = block.getFieldValue('material');
    var dropdown_fill = block.getFieldValue('fill');
    var code = "theDrone.box" + dropdown_fill + "(" + dropdown_material + "," + value_width + ",1," + value_lenght + ");\n";
    return code;
};

Blockly.JavaScript['circle'] = function (block) {
    var value_radius = Blockly.JavaScript.valueToCode(block, 'radius', Blockly.JavaScript.ORDER_ATOMIC);
    var dropdown_material = block.getFieldValue('material');
    var dropdown_fill = block.getFieldValue('fill');
    var code = "theDrone.cylinder" + dropdown_fill + "(" + dropdown_material + "," + value_radius + ",1);\n";
    return code;
};

Blockly.JavaScript['delete'] = function (block) {
    var value_width = Blockly.JavaScript.valueToCode(block, 'width', Blockly.JavaScript.ORDER_ATOMIC);
    var value_height = Blockly.JavaScript.valueToCode(block, 'height', Blockly.JavaScript.ORDER_ATOMIC);
    var value_lenght = Blockly.JavaScript.valueToCode(block, 'lenght', Blockly.JavaScript.ORDER_ATOMIC);
    var code = "theDrone.box(0," + value_width + "," + value_height + "," + value_lenght + ");\n";
    return code;
};

Blockly.JavaScript['inventory'] = function (block) {
    var fname = block.getFieldValue('param');
    var statements_statements = Blockly.JavaScript.statementToCode(block, 'statements');
    var code = "var inventory = require('inventory');\nvar items = require('items');\ncommand( '" + fname + "', function ( parameters, player ) {\nvar theInventory = new inventory(player);\n";
    code = code + "var timeoutStop = new Date().getTime()+500;\n"; // set maximum run time for a script
    code = code + statements_statements;
    code = code + "});";
    return code;
};

Blockly.JavaScript['weapons_armor'] = function (block) {
    var dropdown_item = block.getFieldValue('item');
    var code = "theInventory.add(items." + dropdown_item + "(1))" + ";\n";
    return code;
};

Blockly.JavaScript['tools'] = function (block) {
    var dropdown_item = block.getFieldValue('item');
    var code = "theInventory.add(items." + dropdown_item + "(1))" + ";\n";
    return code;
};

Blockly.JavaScript['food'] = function (block) {
    var dropdown_item = block.getFieldValue('item');
    var code = "theInventory.add(items." + dropdown_item + "(1))" + ";\n";
    return code;
};

Blockly.JavaScript['transportation'] = function (block) {
    var dropdown_item = block.getFieldValue('item');
    var code = "theInventory.add(items." + dropdown_item + "(1))" + ";\n";
    return code;
};


Blockly.JavaScript['world_broadcast'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_server.broadcastMessage(" + c + ");\n";
    return a;
};

Blockly.JavaScript['player_sendMessage'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var a ="player.sendMessage(" + c + ");\n";
    return a;
};

Blockly.JavaScript['world_livingentities'] = function (b) {
    var a = "hw_world.getLivingEntities().toArray()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_entities'] = function (b) {
    var a = "hw_world.getEntities().toArray()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_getlocation'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getLocation()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_getlocation'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getLocation()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['location_mousepos'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "require('utils').getMousePos(" + b + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_create_location'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "new hw_location(hw_world," + c + "," + b + "," + a + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['location_add'] = function (e) {
    var f = Blockly.JavaScript.valueToCode(e, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(e, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var d = f + ".clone().add(" + c + "," + b + "," + a + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['world_create_location_yp'] = function (f) {
    var c = Blockly.JavaScript.valueToCode(f, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(f, "yaw", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "pitch", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "new hw_location(hw_world," + c + "," + b + "," + a + "," + g + "," + e + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['location_add_yp'] = function (f) {
    var h = Blockly.JavaScript.valueToCode(f, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(f, "yaw", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "pitch", Blockly.JavaScript.ORDER_ATOMIC);
    var d = h + ".clone().add(new hw_location(hw_world," + c + "," + b + "," + a + "," + g + "," + e + "))";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['location_getdir'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "Drone.getDirFromRotation(" + c + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['location_getset'] = function (e) {
    var f = Blockly.JavaScript.valueToCode(e, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = e.getFieldValue("OPTION");
    var d = a.split("_");
    var b = "";
    if (d[1] == "input") {
        var c = Blockly.JavaScript.valueToCode(e, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
        b = f + "." + d[0] + "(" + c + ")";
        if (d[3] == "no") {
            return b + ";\n"
        } else {
            return [b, Blockly.JavaScript.ORDER_ATOMIC]
        }
    } else {
        b = f + "." + d[0] + "()";
        if (d[3] == "no") {
            return b + ";\n"
        } else {
            return [b, Blockly.JavaScript.ORDER_ATOMIC]
        }
    }
};


Blockly.JavaScript['location_distance'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "locationA", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "locationB", Blockly.JavaScript.ORDER_ATOMIC);
    var c = b + ".distance(" + a + ")";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_explosion'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world.createExplosion(" + c + ",4);\n";
    return a
};
Blockly.JavaScript['world_lightning'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world.strikeLightning(" + c + ");\n";
    return a
};
Blockly.JavaScript['world_fireworks'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "require('fireworks').firework(" + c + ");\n";
    return a
};

Blockly.JavaScript['world_generatetree'] = function (c) {
    var b = c.getFieldValue("treeType");
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world.generateTree(" + d + ", hw_treetype." + b + " );\n";
    return a
};

Blockly.JavaScript['world_boolean_method'] = function (c) {
    var b = c.getFieldValue("method");
    var a = "hw_world." + b + "()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_number_method'] = function (c) {
    var b = c.getFieldValue("method");
    var a = "hw_world." + b + "()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_storm'] = function (c) {
    var b = c.getFieldValue("hasStorm");
    var a = "hw_world.setStorm(" + b + ");\n";
    return a
};

Blockly.JavaScript['world_boolean_method_set'] = function (d) {
    var c = d.getFieldValue("method");
    var b = Blockly.JavaScript.valueToCode(d, "val", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world." + c + "(" + b + ");\n";
    if (c == "setSpawnFlags") {
        a = "hw_world." + c + "(" + b + "," + b + ");\n"
    }
    return a
};


Blockly.JavaScript['world_number_method_set'] = function (d) {
    var c = d.getFieldValue("method");
    var b = Blockly.JavaScript.valueToCode(d, "val", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world." + c + "(" + b + ");\n";
    return a
};

Blockly.JavaScript['world_spawn_arrow'] = function (g) {
    var h = Blockly.JavaScript.valueToCode(g, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(g, "directionx", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "directiony", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "directionz", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(g, "speed", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(g, "spread", Blockly.JavaScript.ORDER_ATOMIC);
    var e = "hw_world.spawnArrow(" + h + ",new hw_util.Vector(" + d + "," + c + "," + a + ")," + b + "," + f + ");\n";
    return e
};

Blockly.JavaScript['world_time'] = function (c) {
    var b = c.getFieldValue("timeType");
    var a = "";
    if (b == "realTime") {
        a = "require('utils').time24(hw_world)"
    } else {
        if (b == "minecraftTime") {
            a = "hw_world.time"
        }
    }
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

//michael add start
Blockly.JavaScript['blocks_setblock'] = function (block) {
    var location = Blockly.JavaScript.valueToCode(block, 'location', Blockly.JavaScript.ORDER_ATOMIC);
    var blockType = Blockly.JavaScript.valueToCode(block, "blockType", Blockly.JavaScript.ORDER_ATOMIC);
    var value = "hw_setblock.putBlock(" + location + "," + blockType + ");\n";
    return value;
}

Blockly.JavaScript['blocks_setblock_res'] = function (block) {
    var location = Blockly.JavaScript.valueToCode(block, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var blockType = Blockly.JavaScript.valueToCode(block, "blockType", Blockly.JavaScript.ORDER_ATOMIC);
    var value = "hw_setblock.putBlock(" + location + "," + blockType + ")";
    return [value, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['block_getblock_from_loc'] = function (block) {
    var location = Blockly.JavaScript.valueToCode(block, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var value = location + ".getBlock()";
    return [value, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['block_method_setget'] = function (c) {
    var g = Blockly.JavaScript.valueToCode(c, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var f = c.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(c, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['block_smart_all_id'] = function (block) {
    var item = block.getFieldValue("item");
    var targetBlock = "blocks." + item ;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['blocks_rail'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name ;
    return [targetBlock, Blockly.JavaScript.ORDER_NONE]
};

Blockly.JavaScript['blocks_mnature'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = " blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_flower'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name ;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_structure'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_mnaturez'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_item'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_stairs'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_ore'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_nether'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['blocks_glasses'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['stained_glass_pane'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name ;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['stained_clay'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['stained_wool'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['carpet'] = function (block) {
    var name = block.getFieldValue("name");
    var targetBlock = "blocks." + name;
    return [targetBlock, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['block_blockstate_is'] = function (block) {
    var blockState = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var cls = block.getFieldValue("classtype");
    var result = blockState + " instanceof hw_block." + cls;
    return [result, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['block_sign_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};


Blockly.JavaScript['block_chest_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};


Blockly.JavaScript['block_commandblock_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['block_furnace_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    b = b.replace("inventory", "getInventory().");
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['block_jukebox_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['block_dropper_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['block_dispenser_method'] = function (block) {
    var g = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};


Blockly.JavaScript['block_beacon_method'] = function (block) {
    var h = Blockly.JavaScript.valueToCode(block, "blockstate", Blockly.JavaScript.ORDER_ATOMIC);
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var k = "";
    var b = h + ".";
    var g = false;
    for (var e = 0; e < a.length; e++) {
        var d = a[e].split("_");
        if (e == 0) {
            k = d[0];
            b += d[2] + "(";
            if (d[2] == "getEntitiesInRange") {
                g = true
            }
        } else {
            var j = Blockly.JavaScript.valueToCode(block, d[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += j;
            if (e < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (k == "ret") {
        if (g) {
            return ["array2jsArray(" + b + ").toArray())", Blockly.JavaScript.ORDER_ATOMIC]
        } else {
            return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
        }
    } else {
        if (k == "proc") {
            return b + ");\n"
        }
    }
};

Blockly.JavaScript['event_helper'] = function (block) {
    var eventType = Blockly.JavaScript.valueToCode(block, "eventType", Blockly.JavaScript.ORDER_ATOMIC);
    var code = Blockly.JavaScript.statementToCode(block, "statement");
    var result = "events.hw_event_" + eventType + "( function( event ) { \n" + code + " }, player);\n";
    return result;
};

Blockly.JavaScript['event_player'] = function (block) {
    var type = block.getFieldValue("event_type");
    var code = type;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_player'] = function (block) {
    var code = "event.getPlayer()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getmessagebyjoin'] = function (block) {
    var code = "event.getJoinMessage()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_setmessage_join'] = function (block) {
    var msg = Blockly.JavaScript.valueToCode(block, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setJoinMessage(" + msg + ");\n";
    return code;
};

Blockly.JavaScript['event_getmessagebyquit'] = function (block) {
    var code = "event.getQuitMessage()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_setmessage_quit'] = function (block) {
    var msg = Blockly.JavaScript.valueToCode(block, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setQuitMessage(" + msg + ");\n";
    return code;
};

Blockly.JavaScript['event_move_from'] = function (block) {
    var code = "event.getFrom()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_move_to'] = function (block) {
    var code = "event.getTo()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getachievement'] = function (block) {
    var code = "event.getAchievement()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_itemdrop_itemstack'] = function (block) {
    var code = "(event.getItemDrop() == null ? null : event.getItemDrop().getItemStack())";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_itemheld_newslot'] = function (block) {
    var code = "event.getNewSlot()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_interactentity_entity'] = function (block) {
    var code = "event.getRightClicked()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_flight_isflying'] = function (block) {
    var code = "event.isFlying()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_pickup_item'] = function (block) {
    var code = "(event.getItem()==null ? null : event.getItem().getItemStack())";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_pickup_getremaining'] = function (block) {
    var code = "event.getRemaining()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_player_itemconsume_setitem'] = function (block) {
    var item = Blockly.JavaScript.valueToCode(block, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setItem(" + item + ");\n";
    return code;
};

Blockly.JavaScript['event_player_death_method'] = function (block) {
    var g = "event";
    var f = block.getFieldValue("OPTION");
    var a = f.split(".");
    var j = "";
    var b = g + ".";
    for (var d = 0; d < a.length; d++) {
        var e = a[d].split("_");
        if (d == 0) {
            j = e[0];
            b += e[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(block, e[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (d < (a.length - 1)) {
                b += ",";
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC];
    } else {
        if (j == "proc") {
            return b + ");\n";
        }
    }
};

Blockly.JavaScript['event_helper_return'] = function (block) {
    var eventType = Blockly.JavaScript.valueToCode(block, "eventType", Blockly.JavaScript.ORDER_ATOMIC);
    var statement = Blockly.JavaScript.statementToCode(block, "statement");
    var code = "events.hw_event_" + eventType + "( function( event ) { \n" + statement + " }, player);\n";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_listener_unregister'] = function (block) {
    var event = Blockly.JavaScript.valueToCode(block, "eventType", Blockly.JavaScript.ORDER_ATOMIC);
    var code = event + ".unregister();\n";
    return code;
};

Blockly.JavaScript['event_player_interactentity_entity'] = function (block) {
    var code = "event.getRightClicked()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_clearEvents'] = function (block) {
    var code = "hw_clearEvents(((player)).getName());\n ";
    return code;
};

Blockly.JavaScript['event_iscancelled'] = function (block) {
    var code = "event.isCancelled()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_cancelled'] = function (block) {
    var code = "event.setCancelled(true);\n";
    return code;
};

Blockly.JavaScript['itemsDropByEvent'] = function (block) {
    var code = "event.getItemDrop()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['itemsBrokenInEvent'] = function (block) {
    var code = "event.getBrokenItem()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_chat_get'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event." + method + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_chat_set'] = function (block) {
    var method = block.getFieldValue("method");
    var msg = Blockly.JavaScript.valueToCode(block, "text", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event." + method + "(" + msg + ");\n";
    return code;
};

Blockly.JavaScript['event_helper_priority'] = function (block) {
    var eventType = Blockly.JavaScript.valueToCode(block, "eventType", Blockly.JavaScript.ORDER_ATOMIC);
    var priority = block.getFieldValue("priority");
    var statement = Blockly.JavaScript.statementToCode(block, "statement");
    var code = "events.hw_event_" + eventType + "( function( event ) { \n" + statement + " }, player,'" + priority + "');\n";
    return code;
};

Blockly.JavaScript['event_getmessagebycmd'] = function (block) {
    var code = "event.getMessage()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_setmessage_cmd'] = function (block) {
    var msg = Blockly.JavaScript.valueToCode(block, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setMessage(" + msg + ");\n";
    return code;
};

Blockly.JavaScript['event_playerinteractevent_getaction'] = function (block) {
    var code = "event.getAction()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_action'] = function (block) {
    var action = block.getFieldValue("actionName");
    var code = "hw_event.block.Action." + action;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_playerinteractevent_if'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event." + method + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_playerinteractevent_getclickedblock'] = function (block) {
    var code = "event.getClickedBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getBlockFaceInEvent'] = function (block) {
    var code = "event.getBlockFace()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['enumInBlockFace'] = function (block) {
    var name = block.getFieldValue("NAME");
    var code = "hw_block.BlockFace." + name;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_playerinteractevent_getitem'] = function (block) {
    var code = "event.getItem()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_block'] = function (block) {
    var type = block.getFieldValue("event_type");
    var code = type;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_block_block'] = function (block) {
    var code = "event.getBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_block_player'] = function (block) {
    var code = "event.getPlayer()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_entity'] = function (block) {
    var eventType = block.getFieldValue("event_type");
    var code = eventType;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_evententity'] = function (block) {
    var code = "event.getEntity()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_damager'] = function (block) {
    var code = "event.getDamager()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_damage_getdamage'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event." + method + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_damage_setdamage'] = function (block) {
    var damage = Blockly.JavaScript.valueToCode(block, "damage", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setDamage(" + damage + ");\n";
    return code;
};

Blockly.JavaScript['event_getdamagecause'] = function (block) {
    var code = "event.getCause()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_damagecause'] = function (block) {
    var reason = block.getFieldValue("reason");
    var code = "hw_event.entity.EntityDamageEvent.DamageCause." + reason;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getDamagerInEvent'] = function (block) {
    var code = "event.getDamager()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_entity_death_getdrops'] = function (block) {
    var code = "(event.getDrops() == null ? null : array2jsArray( event.getDrops().toArray()))";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['entity_liveentity_killer'] = function (block) {
    var entity = Blockly.JavaScript.valueToCode(block, "LivingEntity", Blockly.JavaScript.ORDER_ATOMIC);
    var code = entity + ".getKiller()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_entity_death_droppedexp'] = function (block) {
    var code = "event.getDroppedExp()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_entity_death_setexp'] = function (block) {
    var exp = Blockly.JavaScript.valueToCode(block, "droppedexp", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setDroppedExp(" + exp + ");\n";
    return code;
};

Blockly.JavaScript['event_bow_getbow'] = function (block) {
    var code = "event.getBow()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_bow_getprojectile'] = function (block) {
    var code = "event.getProjectile()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_bow_setprojectile'] = function (block) {
    var entity = Blockly.JavaScript.valueToCode(block, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setProjectile(" + entity + ");\n";
    return code;
};

Blockly.JavaScript['event_entitytarget_gettarget'] = function (block) {
    var code = "event.getTarget()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_targetreason'] = function (block) {
    var reason = block.getFieldValue("reason");
    var code = "hw_event.entity.EntityTargetEvent.TargetReason." + reason;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_entitytarget_settarget'] = function (block) {
    var target = Blockly.JavaScript.valueToCode(block, "target", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setTarget(" + target + ");\n";
    return code;
};

Blockly.JavaScript['entityevent_potionsplash'] = function (block) {
    var code = "potionSplash";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getentity'] = function (block) {
    var code = "event.getEntity()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getpotion'] = function (block) {
    var code = "event.getPotion()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getaes'] = function (block) {
    var code = "event.getAffectedEntities().toArray()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_projectile'] = function (block) {
    var eventType = block.getFieldValue("event_type");
    var code = eventType;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_projectile_projectile'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event.getEntity()." + method + "()";
    if (method == "self") {
        code = "event.getEntity()";
    }
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_projectile_projectile_entity'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event.getEntity()." + method + "()";
    if (method == "self") {
        code = "event.getEntity()";
    }
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_projectile_projectile_type'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event.getEntity()." + method + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_projectile_projectile_loc'] = function (block) {
    var method = block.getFieldValue("method");
    var code = "event.getEntity()." + method + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};


Blockly.JavaScript['event_inventory'] = function (block) {
    var eventType = block.getFieldValue("event_type");
    var code = eventType;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getwhoclicked'] = function (block) {
    var code = "event.getWhoClicked()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getclickedinventory'] = function (block) {
    var code = "event.getClickedInventory()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_inventory_click'] = function (block) {
    var type = block.getFieldValue("type");
    var code = "event." + type + "()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getcurrentitem'] = function (block) {
    var code = "event.getCurrentItem()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getslot'] = function (block) {
    var code = "event.getRawSlot()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getnorawslot'] = function (block) {
    var code = "event.getSlot()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_click_setItem'] = function (block) {
    var items = Blockly.JavaScript.valueToCode(block, "itemstack", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setCurrentItem(" + items + ");\n";
    return code;
};

Blockly.JavaScript['event_inventory_getinventory'] = function (block) {
    var code = "event.getInventory()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getplayer'] = function (block) {
    var code = "event.getPlayer()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_inventory_getcursor'] = function (block) {
    var code = "event.getCursor()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};


Blockly.JavaScript['whether_dragevent_equal'] = function (block) {
    var option = block.getFieldValue("OPTION1");
    var code = "event.getType() == hw_event.inventory.DragType." + option;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_enchant'] = function (block) {
    var ench = block.getFieldValue("ench_event");
    var code = ench;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_enchant_block'] = function (block) {
    var code = "event.getEnchantBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_enchanter'] = function (block) {
    var code = "event.getEnchanter()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_enchant_item'] = function (block) {
    var code = "event.getItem()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_furnace'] = function (block) {
    var eventType = block.getFieldValue("event_type");
    var code = eventType;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_furnace_block'] = function (block) {
    var code = "event.getBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_furnacesmelt_getresult'] = function (block) {
    var code = "event.getResult()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_furnacesmelt_getsource'] = function (block) {
    var code = "event.getSource()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_furnacesmelt_setresult'] = function (block) {
    var item = Blockly.JavaScript.valueToCode(block, "itemstack", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setResult(" + item + ");\n";
    return code;
};

Blockly.JavaScript['event_craftitem'] = function (block) {
    var eventType = block.getFieldValue("event_type");
    var code = eventType;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_craftitem_getresult'] = function (block) {
    var code = "event.getRecipe().getResult()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['eventTypeOfWeather'] = function (block) {
    var field = block.getFieldValue("NAME");
    var code = field;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getWorldInWeatherEvent'] = function (block) {
    var code = "event.getWorld()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['eventToThunderState'] = function (block) {
    var code = "event.toThunderState()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['eventToWeatherState'] = function (block) {
    var code = "event.toWeatherState()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['eventOfHanging'] = function (block) {
    var name = block.getFieldValue("NAME");
    var code = name;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getplayer'] = function (block) {
    var code = "event.getPlayer()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['event_getblock'] = function (block) {
    var code = "event.getBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['getCauseFromHangingEvent'] = function (b) {
    var code = "event.getCause()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['causeTypeOfHangingEvent'] = function (block) {
    var name = block.getFieldValue("NAME");
    var code = "hw_event.hanging.HangingBreakEvent.RemoveCause." + name;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['vehicleEvents'] = function (block) {
    var event = block.getFieldValue("event");
    var code = event;
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getVehicleOfVehicleEvent'] = function (block) {
    var code = "event.getVehicle()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getBlockOfVehicleEvent'] = function (block) {
    var code = "event.getBlock()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getAttackerOfVehicleEvent'] = function (block) {
    var code = "event.getAttacker()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getDamageOfVehicleEvent'] = function (block) {
    var code = "event.getDamage()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['setDamageOfVehicleEvent'] = function (block) {
    var damage = Blockly.JavaScript.valueToCode(block, "damage", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "event.setDamage("+ damage +")";
    return code;
};

Blockly.JavaScript['getEntityOfVehicleEvent'] = function (block) {
    var code = "event.getEntity()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getEnteredOfVehicleEvent'] = function (block) {
    var code = "event.getEntered()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};


Blockly.JavaScript['getExitedOfVehicleEvent'] = function (block) {
    var code = "getExited()";
    return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['particle_line'] = function (block) {
    var type = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var from = Blockly.JavaScript.valueToCode(block, "from", Blockly.JavaScript.ORDER_ATOMIC);
    var to = Blockly.JavaScript.valueToCode(block, "to", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "particle.line(" + type + "," + from + "," + to + ");\n";
    return code;
};

Blockly.JavaScript['particle_type'] = function (block) {
    var type = block.getFieldValue("type");
    var code = "particle.particles." + type;
    return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['particle_point'] = function (block) {
    var type = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var from = Blockly.JavaScript.valueToCode(block, "from", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "particle.point(" + type + "," + from + ");\n";
    return code;
};

Blockly.JavaScript['particle_sphere'] = function (block) {
    var type = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var location = Blockly.JavaScript.valueToCode(block, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var radius = Blockly.JavaScript.valueToCode(block, "radius", Blockly.JavaScript.ORDER_ATOMIC);
    var code = "particle.sphere(" + type + "," + location + "," + radius + ");\n";
    return code;
};

Blockly.JavaScript['sounds_of_player'] = function (block) {
    var player = Blockly.JavaScript.valueToCode(block, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(block, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(block, "Sound", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(block, "volume", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(block, "pitch", Blockly.JavaScript.ORDER_ATOMIC);
    var code = player + ".playSound(" + a + "," + c + "," + f + "," + b + ");\n";
    return code;
};

Blockly.JavaScript['music_play'] = function (d) {
    var a = d.getFieldValue("tempo");
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b;
    b = new Array(d.itemCount_);
    for (var e = 0; e < d.itemCount_; e++) {
        b[e] = Blockly.JavaScript.valueToCode(d, "ADD" + e, Blockly.JavaScript.ORDER_COMMA) || "''"
    }
    b = "playTune(" + a + "," + c + "," + b.join(",") + ");\n";
    return b
};
Blockly.JavaScript['music_tones'] = function (c) {
    var a = c.getFieldValue("tone");
    var b = "new Tone(Tones." + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['music_rest'] = function (b) {
    var a = '"rest"';
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['music_instrument'] = function (d) {
    var a = d.getFieldValue("instrument");
    var c = Blockly.JavaScript.valueToCode(d, "tone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + "(" + c + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['music_tonal'] = function (d) {
    var a = d.getFieldValue("methods");
    var c = Blockly.JavaScript.valueToCode(d, "tone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + "(" + c + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_villager'] = function (c) {
    var b = c.getFieldValue("villager_action");
    var a = "hw_sound.ENTITY_VILLAGER_" + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_horses'] = function (c) {
    var a = c.getFieldValue("horses_type_and_action");
    var b = "hw_sound.ENTITY_HORSE_" + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_fireworks'] = function (b) {
    var c = b.getFieldValue("fireworks_types");
    var a = "hw_sound.ENTITY_" + c;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_blocks'] = function (c) {
    var a = c.getFieldValue("block_types");
    var b = "hw_sound." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_not_hostile_mobs'] = function (c) {
    var a = c.getFieldValue("mobs");
    var b = "hw_sound.ENTITY_" + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_hostile_mobs'] = function (c) {
    var a = c.getFieldValue("mobs");
    var b = "hw_sound.ENTITY_" + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_environment'] = function (c) {
    var a = c.getFieldValue("types");
    var b = "hw_sound." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['sounds_of_player'] = function (g) {
    var d = Blockly.JavaScript.valueToCode(g, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "Sound", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(g, "volume", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(g, "pitch", Blockly.JavaScript.ORDER_ATOMIC);
    var e = d + ".playSound(" + a + "," + c + "," + f + "," + b + ");\n";
    return e
};
Blockly.JavaScript['sounds_of_world'] = function (f) {
    var a = Blockly.JavaScript.valueToCode(f, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "Sound", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "volume", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "pitch", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "hw_world.playSound(" + a + "," + c + "," + e + "," + b + ");\n";
    return d
};
Blockly.JavaScript['sounds_of_stop'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "Sound", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".stopSound(" + a + ");\n";
    return b
};

Blockly.JavaScript['playMusicOf'] = function(e){
    var c = Blockly.JavaScript.valueToCode(e,"player",Blockly.JavaScript.ORDER_ATOMIC);
    var a=e.getFieldValue("OPTION1");
    var d=e.getFieldValue("speed");
    if(a=="圣诞快乐") {
        var b="playTune("+d+","+c+',new Tone(Tones.G),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.C),new Tone(Tones.G),"rest",new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.C),new Tone(Tones.A),"rest",new Tone(Tones.A),new Tone(Tones.F),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.B),"rest",new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.F),new Tone(Tones.D),new Tone(Tones.E),"rest",new Tone(Tones.G),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.C),new Tone(Tones.G),"rest",new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.C),new Tone(Tones.A),"rest",new Tone(Tones.A),new Tone(Tones.F),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hG),"rest",new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.F),new Tone(Tones.D),new Tone(Tones.C));\n'
    }
    if(a=="生日快乐"){
        var b="playTune("+d+","+c+',new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.A),new Tone(Tones.G),"rest",new Tone(Tones.C),new Tone(Tones.B),"rest",new Tone(Tones.G),new Tone(Tones.G),new Tone(Tones.A),new Tone(Tones.G),"rest",new Tone(Tones.D),"rest",new Tone(Tones.C),"rest",new Tone(Tones.G),new Tone(Tones.G),"rest",new Tone(Tones.hG),"rest", new Tone(Tones.E),"rest",new Tone(Tones.C),new Tone(Tones.B),new Tone(Tones.A),"rest",new Tone(Tones.F),new Tone(Tones.F),new Tone(Tones.E),new Tone(Tones.C),new Tone(Tones.D),new Tone(Tones.C),"rest");\n'
    }
    if(a=="两只老虎"){
        var b="playTune("+d+","+c+',new Tone(Tones.C),"rest",new Tone(Tones.D),"rest",new Tone(Tones.E),"rest",new Tone(Tones.C),"rest",new Tone(Tones.C),"rest",new Tone(Tones.D),"rest",new Tone(Tones.E),"rest",new Tone(Tones.C),"rest",new Tone(Tones.E),"rest",new Tone(Tones.F),"rest",new Tone(Tones.hG),"rest","rest",new Tone(Tones.E),"rest",new Tone(Tones.F),"rest",new Tone(Tones.hG),"rest","rest",new Tone(Tones.hG),new Tone(Tones.hA),new Tone(Tones.hG),new Tone(Tones.F),new Tone(Tones.E),"rest",new Tone(Tones.C),"rest",new Tone(Tones.hG),new Tone(Tones.hA),new Tone(Tones.hG),new Tone(Tones.F),new Tone(Tones.E),"rest",new Tone(Tones.C),"rest",new Tone(Tones.D),"rest",new Tone(Tones.G),"rest",new Tone(Tones.C),"rest","rest",new Tone(Tones.D),"rest",new Tone(Tones.hG),"rest",new Tone(Tones.hC),"rest");\n'
    }
    if(a=="小毛驴"){
        var b="playTune("+d+","+c+',new Tone(Tones.C),new Tone(Tones.C),new Tone(Tones.C),new Tone(Tones.E),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hA),new Tone(Tones.hA),new Tone(Tones.hA),new Tone(Tones.hC),new Tone(Tones.hG),"rest",new Tone(Tones.F),new Tone(Tones.F),new Tone(Tones.F),new Tone(Tones.hA),new Tone(Tones.E),new Tone(Tones.E),new Tone(Tones.E),new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.D),new Tone(Tones.D),new Tone(Tones.D),new Tone(Tones.hG),"rest",new Tone(Tones.G),new Tone(Tones.C),new Tone(Tones.C),new Tone(Tones.C),new Tone(Tones.E),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hG),new Tone(Tones.hA),new Tone(Tones.hA),new Tone(Tones.hA),new Tone(Tones.hC),new Tone(Tones.hG),"rest",new Tone(Tones.F),new Tone(Tones.F),new Tone(Tones.F),new Tone(Tones.hA),new Tone(Tones.E),new Tone(Tones.E),new Tone(Tones.E),new Tone(Tones.E),"rest",new Tone(Tones.E),new Tone(Tones.D),new Tone(Tones.D),new Tone(Tones.D),new Tone(Tones.E),new Tone(Tones.C),"rest");\n'
    }
    return b;
};

//michael add end





//test_yan
Blockly.JavaScript['players_onlinelist'] = function (b) {
    var a = "hw_onlinePlayers()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_name'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_player_func(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_me'] = function (b) {
    var a = "player";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['player_isplayer'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + " instanceof hw_Player";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_getset'] = function (h) {
    var b = h.getFieldValue("OPTION1");
    var f = "player";
    var a = h.getFieldValue("OPTION2");
    var g = a.split("_");
    var e = g[0];
    if (b == "get") {
        var c = f + "." + e + "()";
        if (e == "isPlayer") {
            c = f + " instanceof hw_Player"
        }
        if (e == "getActivePotionEffects") {
            c = "(" + f + ".getActivePotionEffects() == null ? null : array2jsArray(" + f + ".getActivePotionEffects().toArray()))"
        }
        return [c, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (b == "set") {
            var d = Blockly.JavaScript.valueToCode(h, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
            var c = f + "." + e + "(" + d + ");\n";
            return c
        }
    }
    return "..."
};

Blockly.JavaScript['player_gamemode_type'] = function (c) {
    var b = c.getFieldValue("gamemode");
    var a = "hw_gameMode." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_hasachievement'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "achievement", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".hasAchievement(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_achievement'] = function (c) {
    var b = c.getFieldValue("NAME");
    var a = "hw_achievement." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['players_sendmsg'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "msg", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "receiver", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".sendMessage(" + c + ");\n";
    return b
};

Blockly.JavaScript['player_potioneffect_ex'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(e, "potiontype", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "duration", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "amplifier", Blockly.JavaScript.ORDER_ATOMIC);
    var d = c + ".addPotionEffect(new hw_potion.PotionEffect(" + f + " , (" + b + " * 20) , " + a + "));\n";
    return d
};

Blockly.JavaScript['player_potion'] = function (c) {
    var b = c.getFieldValue("type");
    var a = "hw_potion.PotionEffectType." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['player_removepotioneffect'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "potiontype", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".removePotionEffect(" + d + ".getType());\n";
    return b
};

Blockly.JavaScript['players_command'] = function (d) {
    var c = "player";
    var a = Blockly.JavaScript.valueToCode(d, "command", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".performCommand(" + a + ");\n";
    return b
};

Blockly.JavaScript['players_chat'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "command", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".chat(" + a + ");\n";
    return b
};

Blockly.JavaScript['player_teleport'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".teleport(" + d + ");\n";
    return a
};

Blockly.JavaScript['players_kick'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "message", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".kickPlayer(" + d + ");\n";
    return a
};
/*
Blockly.JavaScript['players_launchprojectile'] = function (e) {
  var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(e, "item", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(e, "velocity", Blockly.JavaScript.ORDER_ATOMIC);
  var c = d + ".launchProjectile(" + b + ".getEntityClass()).setVelocity(" + d + ".getLocation().getDirection().multiply(" + a + "));\n";
  return c
};
*/

Blockly.JavaScript['players_launchprojectile'] = function (e) {
    var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "velocity", Blockly.JavaScript.ORDER_ATOMIC);
    var tmp = "var speed = " + d + ".getLocation().getDirection().multiply(" + a + ");\n\t";
    tmp = tmp + d + ".launchProjectile(" + b + ".getEntityClass()).setVelocity(speed);\n";
    var c = "if( (" + a + " )>= 20) {\n\t" + d + ".sendMessage(\"倍数设置过高，请降低至20以下。\");\n}\nelse {\n\t"+ tmp +"}\n";
    return c;
};

//yan

//wpstart
Blockly.JavaScript['entitys_type'] = function (c) {
    var b = c.getFieldValue("entityType");
    var a = "hw_entity."+ b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entity_liveentity_killer'] = function (c) {	//haven't tested
    var a = Blockly.JavaScript.valueToCode(c, "LivingEntity", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getKiller()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entity_getset'] = function (h) {
    var b = h.getFieldValue("OPTION1");
    var f = Blockly.JavaScript.valueToCode(h, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var a = h.getFieldValue("OPTION2");
    var g = a.split("_");
    var e = g[0];
    if (b == "get") {
        var c = f + "." + e + "()";
        return [c, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (b == "set") {
            var d = Blockly.JavaScript.valueToCode(h, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
            var c = f + "." + e + "(" + d + ");\n";
            return c
        }
    }
    return "..."
};

Blockly.JavaScript['world_spawnEntity'] = function (c) {
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(c, "entityType", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_world.spawnEntity(" + d + "," + b + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_getnearbyentities'] = function (f) {
    var d = Blockly.JavaScript.valueToCode(f, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var e = d + ".getNearbyEntities(" + c + "," + b + "," + a + ").toArray())";
    return [e, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entity_projectileshooter'] = function (c) {	//haven't tested
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getShooter()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_fromname'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_entity.EntityType.fromName(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_fromid'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "id", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_entity.EntityType.fromId(" + c + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_typetwo'] = function (c) {
    var b = c.getFieldValue("entityType");
    var a = "hw_entity."+b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_create'] = function (c) {
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(c, "entityType", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "require('spawn')(" + b + "," + d + ");\n";
    return a
};


Blockly.JavaScript['world_entityremove'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".remove();\n";
    return b
};

Blockly.JavaScript['vector_create'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "new hw_util.Vector(" + c + "," + b + "," + a + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['vector_getset'] = function (f) {
    var c = Blockly.JavaScript.valueToCode(f, "vector", Blockly.JavaScript.ORDER_ATOMIC);
    var b = f.getFieldValue("OPTION");
    var e = b.split("_");
    var d = "";
    if (e[1] == "input") {
        var a = Blockly.JavaScript.valueToCode(f, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
        d = c + "." + e[0] + "(" + a + ")"
    } else {
        d = c + "." + e[0] + "()";
        if (e[0] == "toLocation") {
            d = c + "." + e[0] + "(hw_world)"
        }
    }
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_setvelocity'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "velocity", Blockly.JavaScript.ORDER_ATOMIC);
    var c = b + ".setVelocity(" + b + ".getVelocity().multiply(" + a + "));\n";
    return c
};

Blockly.JavaScript['vector_parabolic'] = function (f) {
    var e = Blockly.JavaScript.valueToCode(f, "from", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(f, "to", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "height", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "gravity", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.provideFunction_("vector_parabolic", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(from,to,heightGain,gravity) {", " var endGain = to.getBlockY() - from.getBlockY();", " var horizDist = Math.sqrt(distanceSquared(from, to));", " var gain = heightGain;", " var maxGain = gain > (endGain + gain) ? gain : (endGain + gain);", " var a = -horizDist * horizDist / (4 * maxGain);", " var b = horizDist;", " var c = -endGain;", " var slope = -b / (2 * a) - Math.sqrt(b * b - 4 * a * c) / (2 * a);", " var vy = Math.sqrt(maxGain * gravity);", " var vh = vy / slope;", " var dx = to.getBlockX() - from.getBlockX();", " var dz = to.getBlockZ() - from.getBlockZ();", " var mag = Math.sqrt(dx * dx + dz * dz);", " var dirx = dx / mag;", " var dirz = dz / mag;", " var vx = vh * dirx;", " var vz = vh * dirz;", " return new hw_util.Vector(vx, vy, vz);", "}", "function  distanceSquared(  from,   to){", "var dx = to.getBlockX() - from.getBlockX();", "var dz = to.getBlockZ() - from.getBlockZ();", "return dx * dx + dz * dz;", "}"]);
    var c = d + "(" + e + ", " + g + ", " + b + ", " + a + ")";
    return [c, Blockly.JavaScript.ORDER_FUNCTION_CALL];
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_arrow_getdamage'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "arrow", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".spigot().getDamage()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_arrow_setdamage'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "arrow", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "Damage", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".spigot().setDamage(" + c + ");\n ";
    return b
};

Blockly.JavaScript['entitys_horse_setsaddle'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "horse", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getInventory().setSaddle(require('items').saddle(1));\n";
    return b
};

Blockly.JavaScript['entitys_horse_setarmor'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "horse", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "armor", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getInventory().setArmor(" + c + ");\n";
    return b
};

Blockly.JavaScript['items_all'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_horse_set'] = function (f) {
    var b = Blockly.JavaScript.valueToCode(f, "horse", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "variant", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "color", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "style", Blockly.JavaScript.ORDER_ATOMIC);
    var c = b + ".setVariant(" + d + ");\n";
    c = c + b + ".setColor(" + e + ");\n";
    c = c + b + ".setStyle(" + a + ");\n";
    return c
};

Blockly.JavaScript['entitys_horse_variant'] = function (c) {
    var a = c.getFieldValue("variant");
    var b = "hw_entity.Horse.Variant." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_horse_color'] = function (c) {
    var a = c.getFieldValue("color");
    var b = "hw_entity.Horse.Color." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_horse_style'] = function (c) {
    var a = c.getFieldValue("style");
    var b = "hw_entity.Horse.Style." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_wolf_func'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "entityVar", Blockly.JavaScript.ORDER_ATOMIC);
    var d = e.getFieldValue("functionName");
    var a = Blockly.JavaScript.valueToCode(e, "functionParam", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + "." + d + "(" + a + ");\n";
    return b
};




//p npc
Blockly.JavaScript['npc_create'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(e, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "invulnerable", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "hw_npcs.npc(" + c + "," + a + "," + f + "," + b + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['npc_age'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var d = c.getFieldValue("age");
    var b = a + ".getTrait(hw_npcs.npctrait.Age.class).setAge(" + d + ");\n";
    return b
};

Blockly.JavaScript['npc_method'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var c = d.getFieldValue("method");
    var b = a + ".getTrait(hw_npcs.npctrait." + c + ".class).toggle();\n";
    if (c == "Flyable_true") {
        b = a + ".setFlyable(true);\n"
    } else {
        if (c == "Flyable_false") {
            b = a + ".setFlyable(false);\n"
        } else {
            if (c == "controll_true") {
                b = a + ".getTrait(hw_npcs.npctrait.Controllable.class).setEnabled(true);\n"
            } else {
                if (c == "controll_false") {
                    b = a + ".getTrait(hw_npcs.npctrait.Controllable.class).setEnabled(false);\n"
                }
            }
        }
    }
    return b
};
//eventQ
Blockly.JavaScript['npc_teleport'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".teleport(" + d + ",hw_event.player.PlayerTeleportEvent.TeleportCause.COMMAND);\n";
    return b
};

Blockly.JavaScript['npc_equip'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_npcs.equipNPC(" + a + "," + c + ");\n";
    return b
};

Blockly.JavaScript['npc_mount'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getTrait(hw_npcs.npctrait.Controllable.class).mount(" + c + ");\n";
    return b
};

//eventQ
Blockly.JavaScript['npc_usertp'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".teleport(" + a + ".getTrait(hw_npcs.npctrait.CurrentLocation).getLocation(), hw_event.player.PlayerTeleportEvent.TeleportCause.COMMAND);\n";
    return b
};
Blockly.JavaScript['npc_getval'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var c = d.getFieldValue("method");
    var b = a + "." + c + "()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_npcall'] = function (b) {
    var a = "user_npcs";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['npc_destroy'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".destroy();\n";
    return b
};
Blockly.JavaScript['npc_destroyall'] = function (b) {
    var a = "hw_npcs.destroyAll();\n";
    return a
};

Blockly.JavaScript['npc_saveAll'] = function (b) {
    var a = "hw_npcs.storeAll();\n";
    return a
};


//npc目标

Blockly.JavaScript['npc_wandergoal'] = function (e) {
    var a = Blockly.JavaScript.valueToCode(e, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(e, "xrange", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "yrange", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "hw_npcs.wandergoal(" + a + "," + c + "," + b + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_targetneargoal'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "targets", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(e, "aggressive", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "radius", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "hw_npcs.targetneargoal(" + c + "," + b + "," + f + "," + a + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_cancelnavigation'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getNavigator().cancelNavigation();\n";
    return b
};

Blockly.JavaScript['npc_goal_constructor'] = function (f) {
    var b = Blockly.JavaScript.valueToCode(f, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.statementToCode(f, "shouldExecute");
    var a = Blockly.JavaScript.statementToCode(f, "run");
    var d = Blockly.JavaScript.provideFunction_("goal_constructor", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(npc_val) {", "    var _goal = {", "        npc :npc_val,", "        reset : function() {},", "        run : function(selector) {" + a, "                                },", "        shouldExecute : function(selector) {var shouldExecute = false;" + e, "                                           return shouldExecute;}", "     };", "     var goal = hw_npcs.goalConstructor(_goal);", "     return goal;", "}"]);
    var c = d + "(" + b + ")";
    return [c, Blockly.JavaScript.ORDER_FUNCTION_CALL]
};

Blockly.JavaScript['npc_navigatorparameters'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var g = d.getFieldValue("OPTION");
    var a = g.split(".");
    var j = "";
    var b = c + ".getNavigator().getDefaultParameters().";
    for (var e = 0; e < a.length; e++) {
        var f = a[e].split("_");
        if (e == 0) {
            j = f[0];
            b += f[2] + "("
        } else {
            var h = Blockly.JavaScript.valueToCode(d, f[1], Blockly.JavaScript.ORDER_ATOMIC);
            b += h;
            if (e < (a.length - 1)) {
                b += ","
            }
        }
    }
    if (j == "ret") {
        return [b + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (j == "proc") {
            return b + ");\n"
        }
    }
};

//npc move

Blockly.JavaScript['npc_move_location'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getNavigator().setTarget(" + d + ");\n";
    return b
};
Blockly.JavaScript['npc_move_entity'] = function (e) {
    var a = Blockly.JavaScript.valueToCode(e, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(e, "aggressive", Blockly.JavaScript.ORDER_ATOMIC);
    var c = a + ".getNavigator().setTarget(" + b + "," + d + ");\n";
    return c
};

Blockly.JavaScript['npc_attackstrategy_handle'] = function (c) {
    var b = c.getFieldValue("name");
    var a = b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_attackstrategy'] = function (d) {
    var c = Blockly.JavaScript.statementToCode(d, "handle");
    var b = Blockly.JavaScript.provideFunction_("attackstrategy_constructor", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "() {", "  var _goal = {", "    handle : function(attacker,target) {" + c, "    return true; },", "};", "var goal = hw_npcs.attackStrategyConstructor(_goal);", "return goal;", "}"]);
    var a = b + "()";
    return [a, Blockly.JavaScript.ORDER_FUNCTION_CALL]
};


//npc event
Blockly.JavaScript['npc_event'] = function (d) {
    var a = d.getFieldValue("eventType");
    var b = Blockly.JavaScript.statementToCode(d, "NAME");
    var c = "events.hw_on(hw_npcs.event." + a + ",function(event) { \n" + b + " }, player);\n";
    return c
};

Blockly.JavaScript['npc_event_npc'] = function (b) {
    var a = "event.getNPC()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_event_npcspawn_location'] = function (b) {
    var a = "event.getLocation()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['npc_event_npccollision_entity'] = function (b) {
    var a = "event.getCollidedWith()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['npc_event_damagebyblock_damage'] = function (b) {
    var a = "event.getDamager()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['npc_event_damagebyentity_damager'] = function (b) {
    var a = "event.getDamager()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['npc_event_npcclicker'] = function (b) {
    var a = "event.getClicker()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['npc_set_goal'] = function (f) {
    var a = Blockly.JavaScript.valueToCode(f, "npc", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "goal", Blockly.JavaScript.ORDER_ATOMIC);
    var e = f.getFieldValue("method");
    var c = Blockly.JavaScript.valueToCode(f, "priority", Blockly.JavaScript.ORDER_ATOMIC);
    var d = a + ".getDefaultGoalController().addGoal(" + b + "," + c + ");\n";
    if (e == "removeGoal") {
        d = a + ".getDefaultGoalController().removeGoal(" + b + ");\n"
    }
    return d
};

//npc ends

//add_items_yan
Blockly.JavaScript['items_material_byname'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_material.matchMaterial(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_smart_all_material_new'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_material." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_weapon_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_decorate_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_architecture_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_food_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_tool_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_armor_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_musicdiscs_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_potion_material'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "require('items')." + b + "(1).getType()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_itemstack'] = function (d) {
  var a = Blockly.JavaScript.valueToCode(d, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(d, "amount", Blockly.JavaScript.ORDER_ATOMIC);
  var b = "new hw_inventory_pg.ItemStack(" + a + "," + c + ")";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_itemstack2'] = function (e) {
  var a = Blockly.JavaScript.valueToCode(e, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(e, "amount", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(e, "damage", Blockly.JavaScript.ORDER_ATOMIC);
  var b = "new hw_inventory_pg.ItemStack(" + a + "," + c + "," + d + ")";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_itemstack_create'] = function (h) {
    var b = Blockly.JavaScript.valueToCode(h, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(h, "amount", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(h, "damage", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(h, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(h, "lore", Blockly.JavaScript.ORDER_ATOMIC);
	var e = Blockly.JavaScript.provideFunction_("itemStack_all_parameter", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(type,amount,damage,name,lore) {", " var itemStack = new hw_inventory_pg.ItemStack(type,amount);", " if (damage != null){ ", "   itemStack.setDurability(damage); ", " }", " if (name != null) {", "   var itemMeta = itemStack.getItemMeta();", " if (null != itemMeta) { ","   itemMeta.setDisplayName(name);", "   itemStack.setItemMeta(itemMeta);}", " }", " if (lore != null) {", "   var itemMeta = itemStack.getItemMeta();"," if(null != itemMeta) {", "   itemMeta.setLore(hw_arrays.asList(Java.to(lore, \"java.lang.String[]\")));", "   itemStack.setItemMeta(itemMeta); }", " }", "  return itemStack;", "}"]);
    var d = e + "(" + b + ", " + f + ", " + g + ", " + a + ", " + c + ")";
    return [d, Blockly.JavaScript.ORDER_FUNCTION_CALL]
};

Blockly.JavaScript['items_itemstack_getset'] = function (f) {
    var c = f.getFieldValue("OPTION1");
    var e = Blockly.JavaScript.valueToCode(f, "itemstack", Blockly.JavaScript.ORDER_ATOMIC);
    var b = f.getFieldValue("OPTION2");
    if (c == "get") {
        var d = "." + c + b + "()";
        d = e + d;
        if (b == "DisplayName" || b == "Lore") {
            d = "(" + e + ".getItemMeta() == null ? null : ";
            if (b == "DisplayName") {
                d = d + e + ".getItemMeta()." + c + b + "())"
            } else {
                d = d + "(" + e + ".getItemMeta()." + c + b + "() == null ? null : array2jsArray(" + e + ".getItemMeta()." + c + b + "().toArray())))"
            }
        }
        return [d, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (c == "set") {
            var a = Blockly.JavaScript.valueToCode(f, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
            var d = "." + c + b + "(" + a + ");";
            if (b == "DisplayName") {
                d = "itemMeta." + c + b + "(" + a + ");\n";
                d = "var itemMeta = (" + e + ").getItemMeta();\n" + d;
                d = d + "(" + e + ").setItemMeta(itemMeta);\n"
            } else {
                if (b == "Lore") {
                    d = "itemMeta." + c + b + "(hw_arrays.asList(Java.to(" + a + ",\"java.lang.String[]\")));\n";
                    d = "var itemMeta = (" + e + ").getItemMeta();\n" + d;
                    d = d + "(" + e + ").setItemMeta(itemMeta);\n"
                } else {
                    d = "(" + e + ")" + d
                }
            }
            return d
        }
    }
    return "..."
};

Blockly.JavaScript['items_players_itemstackinhand'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getItemInHand()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['world_drop_itemstack'] = function (c) {
    var d = Blockly.JavaScript.valueToCode(c, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(c, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_server.getWorlds().get(0).dropItem(" + d + "," + a + ");\n";
    return b
};

Blockly.JavaScript['items_armor_color_office'] = function (b) {
    var a = "var itemMeta = " + Blockly.JavaScript.valueToCode(b, "armor", Blockly.JavaScript.ORDER_ATOMIC) + ".getItemMeta();\nitemMeta.setColor(hw_color.fromRGB(parseInt('" + b.getFieldValue("color").replace("#", "") + "',16)));\n" + Blockly.JavaScript.valueToCode(b, "armor", Blockly.JavaScript.ORDER_ATOMIC) + ".setItemMeta(itemMeta);\n";
    return a
};

Blockly.JavaScript['pe_block_setcolor'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "blockId", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "colors", Blockly.JavaScript.ORDER_ATOMIC);
    var c = "Block.setColor(" + b + ", " + a + ");\n";
    return c
};

Blockly.JavaScript['items_inventory_setitem'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "inventory", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(d, "index", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "";
    if (e == "null") {
        b = c + ".addItem([" + a + "]);\n"
    } else {
        b = c + ".setItem(" + e + "," + a + ");\n"
    }
    return b
};
Blockly.JavaScript['items_getinventory'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "holder", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getInventory()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_playerinventory'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var d = e.getFieldValue("method");
    var b = c + ".";
    if (d == "openInventory") {
        var a = Blockly.JavaScript.valueToCode(e, "inventory", Blockly.JavaScript.ORDER_ATOMIC);
        b += d + "(" + a + ");\n"
    } else {
        b += d + "();\n"
    }
    return b
};

Blockly.JavaScript['items_getinventory'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "holder", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getInventory()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_createinventory'] = function (e) {
    var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "num", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var c = "hw_server.createInventory(" + d + ", " + b + ", " + a + ")";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_inventory_method'] = function (e) {
    var d = Blockly.JavaScript.valueToCode(e, "inventory", Blockly.JavaScript.ORDER_ATOMIC);
    var h = e.getFieldValue("OPTION");
    var a = h.split(".");
    var k = "";
    var c = d + ".";
    var b = false;
    for (var g = 0; g < a.length; g++) {
        var f = a[g].split("_");
        if (g == 0) {
            k = f[0];
            c += f[2] + "(";
            if (f[1] == "map") {
                b = true
            }
        } else {
            var j = Blockly.JavaScript.valueToCode(e, f[1], Blockly.JavaScript.ORDER_ATOMIC);
            c += j;
            if (g < (a.length - 1)) {
                c += ","
            }
        }
    }
    if (b) {
        c = "javaMap2jsMap(" + c + ")"
    }
    if (k == "ret") {
        return [c + ")", Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (k == "proc") {
            return c + ");\n"
        }
    }
};

Blockly.JavaScript['item_setLivingEquip'] = function (f) {
    var c = f.getFieldValue("OPTION1");
    var e = Blockly.JavaScript.valueToCode(f, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b = f.getFieldValue("OPTION2");
    var d = e + ".getEquipment().";
    if (c == "get") {
        d += c + b + "()";
        return [d, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (c == "set") {
            var a = Blockly.JavaScript.valueToCode(f, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
            d += c + b + "(" + a + ");\n";
            return d
        }
    }
};


Blockly.JavaScript['items_clearrecipes_office'] = function (b) {
    var a = "hw_server.clearRecipes();\n";
    return a
};

Blockly.JavaScript['items_resetrecipes_office'] = function (b) {
    var a = "hw_server.resetRecipes();\n";
    return a
};

Blockly.JavaScript['items_addfurnacerecipe_office'] = function (b) {
    var a = "hw_server.addRecipe(new hw_inventory_pg.FurnaceRecipe(" + Blockly.JavaScript.valueToCode(b, "to", Blockly.JavaScript.ORDER_ATOMIC) + "," + Blockly.JavaScript.valueToCode(b, "from", Blockly.JavaScript.ORDER_ATOMIC) + "));\n";
    return a
};

Blockly.JavaScript['items_addtinyshapedrecipe_office'] = function (f) {
    var l = Blockly.JavaScript.valueToCode(f, "recipe_a", Blockly.JavaScript.ORDER_ATOMIC);
    var j = Blockly.JavaScript.valueToCode(f, "recipe_b", Blockly.JavaScript.ORDER_ATOMIC);
    var i = Blockly.JavaScript.valueToCode(f, "recipe_c", Blockly.JavaScript.ORDER_ATOMIC);
    var h = Blockly.JavaScript.valueToCode(f, "recipe_d", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(f, "recipe_e", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "recipe_f", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "recipe_g", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "recipe_h", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "recipe_i", Blockly.JavaScript.ORDER_ATOMIC);
    var n = Blockly.JavaScript.valueToCode(f, "recipe_out", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "new hw_inventory_pg.ShapedRecipe(" + n + ")";
    var m = ["", "", ""];
    var k = [];
    if (l != "null" && l != "") {
        m[0] = String(m[0]) + String("a");
        k.push('.setIngredient("a",' + l + ")")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (j != "null" && j != "") {
        m[0] = String(m[0]) + String("b");
        k.push('.setIngredient("b",' + j + ")")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (i != "null" && i != "") {
        m[0] = String(m[0]) + String("c");
        k.push('.setIngredient("c",' + i + ")")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (h != "null" && h != "") {
        m[1] = String(m[1]) + String("d");
        k.push('.setIngredient("d",' + h + ")")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (g != "null" && g != "") {
        m[1] = String(m[1]) + String("e");
        k.push('.setIngredient("e",' + g + ")")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (e != "null" && e != "") {
        m[1] = String(m[1]) + String("f");
        k.push('.setIngredient("f",' + e + ")")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (d != "null" && d != "") {
        m[2] = String(m[2]) + String("g");
        k.push('.setIngredient("g",' + d + ")")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    if (c != "null" && c != "") {
        m[2] = String(m[2]) + String("h");
        k.push('.setIngredient("h",' + c + ")")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    if (b != "null" && b != "") {
        m[2] = String(m[2]) + String("i");
        k.push('.setIngredient("i",' + b + ")")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    a = a + '.shape(["' + m.join('","') + '"])' + k.join("");
    a = "hw_server.addRecipe(" + a + ");\n";
    return a
};

Blockly.JavaScript['signs_signsmenu'] = function (e) {
    var b = Blockly.JavaScript.valueToCode(e, "title", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(e, "options", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.statementToCode(e, "statement");
    var c = "require('signs').menu(" + b + ", " + d + ",function(event) { " + a + "})";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['signs_signsmenu_index'] = function (b) {
    var a = "event.number + 1";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['signs_signsmenu_text'] = function (b) {
    var a = "event.text";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['signs_settargetsign'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "signsmenu", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(c, "sign", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + "(" + d + ", true );\n";
    return b
};

Blockly.JavaScript['enchantments_add_enchantment'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "ItemStack", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(d, "Enchantment", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(d, "EnchantLevel", Blockly.JavaScript.ORDER_ATOMIC);
    var a = c + ".addEnchantment(" + b + " ," + e + ");\n";
    return a
};
Blockly.JavaScript['enchantments_of_armor'] = function (c) {
    var b = c.getFieldValue("enchantments");
    var a = "hw_enchantments.Enchantment." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['enchantments_add_unsafeenchantment'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "ItemStack", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(d, "Enchantment", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(d, "EnchantLevel", Blockly.JavaScript.ORDER_ATOMIC);
    var a = c + ".addUnsafeEnchantment(" + b + " ," + e + ");\n";
    return a
};

Blockly.JavaScript['enchantments_remove_enchantment'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "ItemStack", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "Enchantment", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".removeEnchantment(" + c + ");\n";
    return a
};

Blockly.JavaScript['enchantments_get_level'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "ItemStack", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "Enchantment", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getEnchantmentLevel(" + c + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['enchantments_of_weapon'] = function (c) {
    var b = c.getFieldValue("enchantments");
    var a = "hw_enchantments.Enchantment." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['enchantments_of_tool'] = function (c) {
    var b = c.getFieldValue("enchantments");
    var a = "hw_enchantments.Enchantment." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['enchantments_of_bow'] = function (c) {
    var b = c.getFieldValue("enchantments");
    var a = "hw_enchantments.Enchantment." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['enchantments_of_fish'] = function (c) {
    var b = c.getFieldValue("enchantments");
    var a = "hw_enchantments.Enchantment." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
//end_items_yan

//drone start
//t
Blockly.JavaScript['drone_new'] = function (b) {
    var a = "new Drone(player)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
//t
Blockly.JavaScript['drone_fast'] = function (c) {
    var a = c.getFieldValue("fast_value");
    var b = "Drone.opsPerSec = " + a + ";\n";
    return b
};
//t
Blockly.JavaScript['drone_new_location'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "location", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "new Drone(" + c + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
//t
Blockly.JavaScript['drone_new_directloc'] = function (f) {
    var c = Blockly.JavaScript.valueToCode(f, "x", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "y", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "z", Blockly.JavaScript.ORDER_ATOMIC);
    var d = f.getFieldValue("direction");
    var e = "new Drone(" + c + "," + b + "," + a + "," + d + ",hw_world)";
    return [e, Blockly.JavaScript.ORDER_ATOMIC]
};
//t
Blockly.JavaScript['drone_move'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = e.getFieldValue("direction");
    var a = Blockly.JavaScript.valueToCode(e, "num", Blockly.JavaScript.ORDER_ATOMIC);
    var d = c + "." + b + "(" + a + ") ;\n";
    return d
};
//T
Blockly.JavaScript['drone_turn'] = function (e) {
    var c = Blockly.JavaScript.valueToCode(e, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = e.getFieldValue("direction");
    var a = Blockly.JavaScript.valueToCode(e, "num", Blockly.JavaScript.ORDER_ATOMIC);
    if ("false" == b) {
        a = a % 4;
        a = 4 - a
    }
    var d = c + ".turn(" + a + ") ;\n";
    return d
};
//t
Blockly.JavaScript['drone_box'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var c = b + ".box(" + a + ");\n";
    return c
};

Blockly.JavaScript['drone_blocktype'] = function (e) {
    var b = Blockly.JavaScript.valueToCode(e, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(e, "txt", Blockly.JavaScript.ORDER_ATOMIC);
    var c = b + ".blocktype(" + d + "," + a + ");\n";
    return c
};
Blockly.JavaScript['drone_blocktype2'] = function (f) {
    var a = Blockly.JavaScript.valueToCode(f, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "fgBlock", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "bgBlock", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "txt", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".blocktype(" + e + "," + d + "," + c + ",true);\n";
    return b
};
Blockly.JavaScript['drone_box_block'] = function (h) {
    var g = h.getFieldValue("method");
    var d = Blockly.JavaScript.valueToCode(h, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(h, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(h, "width", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(h, "height", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(h, "length", Blockly.JavaScript.ORDER_ATOMIC);
    var e = d + "." + g + "(" + c + "," + a + "," + b + "," + f + ");\n";
    return e
};
Blockly.JavaScript['drone_cylinder'] = function (g) {
    var d = Blockly.JavaScript.valueToCode(g, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var f = g.getFieldValue("method");
    var b = Blockly.JavaScript.valueToCode(g, "radius", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "height", Blockly.JavaScript.ORDER_ATOMIC);
    var e = d + "." + f + "(" + c + "," + b + "," + a + ");\n";
    return e
};
Blockly.JavaScript['drone_prism'] = function (g) {
    var c = Blockly.JavaScript.valueToCode(g, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(g, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var f = g.getFieldValue("method");
    var a = Blockly.JavaScript.valueToCode(g, "width", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(g, "length", Blockly.JavaScript.ORDER_ATOMIC);
    var d = c + "." + f + "(" + b + "," + a + "," + e + ");\n";
    return d
};
Blockly.JavaScript['drone_sphere'] = function (f) {
    var c = Blockly.JavaScript.valueToCode(f, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var e = f.getFieldValue("method");
    var a = Blockly.JavaScript.valueToCode(f, "radius", Blockly.JavaScript.ORDER_ATOMIC);
    var d = c + "." + e + "(" + b + "," + a + ");\n";
    return d
};
Blockly.JavaScript['drone_hemisphere'] = function (g) {
    var d = Blockly.JavaScript.valueToCode(g, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var f = g.getFieldValue("method");
    var b = Blockly.JavaScript.valueToCode(g, "radius", Blockly.JavaScript.ORDER_ATOMIC);
    var a = g.getFieldValue("northSouth");
    var e = d + "." + f + "(" + c + "," + b + "," + a + ");\n";
    return e
};
Blockly.JavaScript['drone_finished'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "drone", Blockly.JavaScript.ORDER_ATOMIC);
    var c = d.getFieldValue("method");
    var b = a + "." + c + "();\n";
    return b
};
//drone end

//sys start
Blockly.JavaScript['sys_getnmsclass'] = function (c) {		//haven't test
    var b = Blockly.JavaScript.valueToCode(c, "classname", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "hw_title.API.getNMSClass(" + b + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_js'] = function (c) {
    var b = c.getFieldValue("js");
    var a = b + "\n";
    return a
};

Blockly.JavaScript['sys_js_return'] = function (c) {
    var b = c.getFieldValue("js");
    var a = b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_changejs_office'] = function (b) {
    var a = Blockly.JavaScript.valueToCode(b, "code", Blockly.JavaScript.ORDER_ATOMIC) + b.getFieldValue("js");
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_changejs_statement_office'] = function (b) {
    var a = Blockly.JavaScript.valueToCode(b, "code", Blockly.JavaScript.ORDER_ATOMIC) + b.getFieldValue("js") + "\n";
    return a
};

Blockly.JavaScript['sys_change'] = function (b) {
    var a = Blockly.JavaScript.valueToCode(b, "code", Blockly.JavaScript.ORDER_ATOMIC);
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_typeof_office'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
    var a = d.getFieldValue("TYPE");
    switch (a) {
        case"math":
            a = "'number'";
            break;
        case"logic":
            a = "'boolean'";
            break;
        case"texts":
            a = "'string'";
            break;
        default:
    }
    if (c == "") {
        c = undefined
    }
    var b = "(typeof(" + c + ")==" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_number'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "value", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "Number(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_string'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "value", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "String(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_boolean'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "value", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "Boolean(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_actionbar_office'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "msg", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "receiver", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "hw_title.API.sendOutChat(" + a + "," + c + ");\n";
    return b
};

Blockly.JavaScript['sys_title'] = function (g) {
    var e = Blockly.JavaScript.valueToCode(g, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "fadeIn", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(g, "stay", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(g, "fadeOut", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "title", Blockly.JavaScript.ORDER_ATOMIC);
    var h = Blockly.JavaScript.valueToCode(g, "subtitle", Blockly.JavaScript.ORDER_ATOMIC);
    var d = "hw_title.API.sendTitle(" + e + "," + a + "," + f + "," + b + "," + c + "," + h + ");\n";
    return d
};

Blockly.JavaScript['sys_tab_title'] = function (e) {
    var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "header", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "footer", Blockly.JavaScript.ORDER_ATOMIC);
    var c = "hw_title.API.sendTabTitle(" + d + "," + b + "," + a + ");\n";
    return c
};

Blockly.JavaScript['sys_http_responsecode'] = function (b) {
    var a = "responseCode";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_http_responsebody'] = function (b) {
    var a = "responseBody";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_http'] = function (g) {
    var f = g.getFieldValue("method");
    var b = Blockly.JavaScript.valueToCode(g, "url", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.statementToCode(g, "callback");
    var c = "";
    if (f == "GET") {
        c = "require('http/request').request(" + b + ",function(responseCode, responseBody) {\n";
        c += d + "});\n"
    } else {
        var a = Blockly.JavaScript.valueToCode(g, "params", Blockly.JavaScript.ORDER_ATOMIC);
        var e = g.getFieldValue("contentType");
        c = "require('http/request').request({\n";
        c += "        url: " + b + ",\n";
        c += "        method: 'POST',\n";
        c += "        params: " + a + ",\n";
        c += "        contentType: '" + e + "',\n";
        c += "}, function(responseCode, responseBody) {\n";
        c += d + "});\n"
    }
    return c
};

Blockly.JavaScript['sys_locationtojson'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "require('utils').locationToJSON(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_locationfromjson'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "require('utils').locationFromJSON(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_json_parse'] = function (b) {
    var c = Blockly.JavaScript.valueToCode(b, "content", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "JSON.parse(" + c + ")";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_interval'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "time", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.statementToCode(d, "statement");
    var b = "hw_interval(player,function() {" + a + "},(" + c + " * 1000));\n";
    return b
};

Blockly.JavaScript['event_clearIntervals'] = function (b) {
    var a = "hw_clearIntervals(((player)).getName());\n";
    return a
};

Blockly.JavaScript['event_interval_return'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "time", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.statementToCode(d, "statement");
    var b = "hw_interval(player,function() {" + a + "},(" + c + " * 1000))";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_interval_clear'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "interval", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "clearInterval(" + b + ");\n";
    return a
};

Blockly.JavaScript['event_timeout'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "time", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.statementToCode(d, "statement");
    var b = "hw_timeout(player,function() {" + a + "},(" + c + " * 1000));\n";
    return b
};

Blockly.JavaScript['event_timeout_return'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "number", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.statementToCode(d, "NAME");
    var b = "hw_timeout(player,function(){\n" + a + "},(" + c + " * 1000))";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['event_timeout_clear'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "timeout", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "clearTimeout(" + a + ");\n";
    return b
};

Blockly.JavaScript['sys_free_scoreboard'] = function (g) {
    var b = Blockly.JavaScript.valueToCode(g, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var f = Blockly.JavaScript.valueToCode(g, "displayname", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(g, "displayslot", Blockly.JavaScript.ORDER_ATOMIC);
    var e = b + ".registerNewObjective(" + a + "," + c + ");\n" + b + ".getObjective(" + a + ").setDisplayName(" + f + ");\n" + b + ".getObjective(" + a + ").setDisplaySlot(" + d + ");\n";
    return [e, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_get_score'] = function (c) {
    var b = c.getFieldValue("option");
    var a = "hw_server.getScoreboardManager()." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_score_item'] = function (c) {
    var b = c.getFieldValue("NAME");
    var a = "hw_scoreboard.Criterias." + b;
    if (b == "'dummy'") {
        a = "'dummy'"
    }
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_score_pos'] = function (c) {
    var a = c.getFieldValue("option");
    var b = "hw_scoreboard.DisplaySlot." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_set_score'] = function (e) {
    var a = Blockly.JavaScript.valueToCode(e, "objective", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(e, "object", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "score", Blockly.JavaScript.ORDER_ATOMIC);
    var c = a + ".getScore(" + d + ").score = " + b + ";\n";
    return c
};

Blockly.JavaScript['sys_scoreboard_clear_object'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "objective", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(d, "entry", Blockly.JavaScript.ORDER_ATOMIC);
    var c = a + ".getScoreboard().resetScores(" + a + ".getScore(" + b + ").getEntry());\n";
    return c
};

Blockly.JavaScript['sys_scoreboard_getset'] = function (e) {
    var b = e.getFieldValue("OPTION1");
    var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    if (b == "get") {
        var c = d + ".getScoreboard()";
        return [c, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        var c = d + ".setScoreboard(" + a + ");\n";
        return c
    }
};

Blockly.JavaScript['sys_scoreboard_clear_pos_object'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "slot", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".clearSlot(" + c + ");\n";
    return b
};

Blockly.JavaScript['sys_scoreboard_unregister_ob'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".unregister();\n";
    return b
};

Blockly.JavaScript['sys_scoreboard_interface_item'] = function (e) {
    var c = e.getFieldValue("OPTION1");
    var a = Blockly.JavaScript.valueToCode(e, "n", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "null", Blockly.JavaScript.ORDER_ATOMIC);
    if (c == "getObjective1" || c == "getObjective2" || c == "getObjective3" || c == "getObjectivesByCriteria") {
        var d = a + ".getObjective(" + b + ")"
    } else {
        if (c == "getTeam" || c == "getScores") {
            var d = a + "." + c + "(" + b + ")"
        } else {
            if (c == "getEntries" || c == "getTeams" || c == "getObjectives") {
                var d = a + "." + c + "() == null? null : " + a + "." + c + "().toArray()"
            } else {
                var d = a + "." + c + "()"
            }
        }
    }
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_create'] = function (d) {
    var a = d.getFieldValue("option1");
    var b = Blockly.JavaScript.valueToCode(d, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var c = "hw_scoreboard_({interactions: {" + a + "  : " + b + "}})";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_update'] = function (e) {
    var a = Blockly.JavaScript.valueToCode(e, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(e, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(e, "value", Blockly.JavaScript.ORDER_ATOMIC);
    var c = a + ".update('interactions'," + d + "," + b + ");\n";
    return c
};

Blockly.JavaScript['sys_scoreboard_set'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + ".setScoreboard(" + a + ");\n";
    return b
};

Blockly.JavaScript['sys_scoreboard_create_rule_return'] = function (g) {		//not tested
    var b = Blockly.JavaScript.valueToCode(g, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var a = g.getFieldValue("OPTION1");
    var e = g.getFieldValue("d");
    var f = Blockly.JavaScript.valueToCode(g, "obj1", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "team1", Blockly.JavaScript.ORDER_ATOMIC);
    if (a == "registerNewObjective") {
        if (e == "'dummy'") {
            var d = b + "." + a + "(" + f + "," + e + ") "
        } else {
            var d = b + "." + a + "(" + f + ",hw_scoreboard.Criterias." + e + ") "
        }
    } else {
        if (a == "registerNewTeam") {
            var d = b + "." + a + "(" + c + ") "
        }
    }
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_scoreboard_method'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var c = d.getFieldValue("NAME");
    var a = b + "." + c + "();\n";
    return a
};

Blockly.JavaScript['sys_scoreboard_create_rule'] = function (g) {
    var b = Blockly.JavaScript.valueToCode(g, "scoreboard", Blockly.JavaScript.ORDER_ATOMIC);
    var a = g.getFieldValue("OPTION1");
    var e = g.getFieldValue("d");
    var f = Blockly.JavaScript.valueToCode(g, "obj1", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "team1", Blockly.JavaScript.ORDER_ATOMIC);
    if (a == "registerNewObjective") {
        if (e == "'dummy'") {
            var d = b + "." + a + "(" + f + "," + e + ");\n"
        } else {
            var d = b + "." + a + "(" + f + ",hw_scoreboard.Criterias." + e + ");\n"
        }
    } else {
        if (a == "registerNewTeam") {
            var d = b + "." + a + "(" + c + ");\n"
        }
    }
    return d
};

Blockly.JavaScript['sys_command_create_completion'] = function (e) {	//not test
    var a = Blockly.JavaScript.valueToCode(e, "stringName", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.statementToCode(e, "command");
    var d = Blockly.JavaScript.statementToCode(e, "tab");
    var c = "pluginCreateCommandTabCompletes(" + a + ",function(sender, commandLabel, args){\n" + b + "\n},function(sender, alias, args){\n" + d + "})";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_command_parameter'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "";
    return b
};

Blockly.JavaScript['sys_command_append_player'] = function (b) {
    var a = "sender";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_command_append_command'] = function (b) {
    var a = "commandLabel";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_command_append_para_array'] = function (b) {
    var a = "javaArray2jsArray(args)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_command_completion_array'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "array", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "return " + b + ";\n";
    return a
};

Blockly.JavaScript['sys_command_create'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "command", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.statementToCode(d, "value");
    var b = "pluginCreateCommand(" + a + ",function(sender,commandLabel,args) {\n" + c + "\n})";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_command_map'] = function (f) {
    var b = f.getFieldValue("OPTION1");
    var a = Blockly.JavaScript.valueToCode(f, "command",Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "text", Blockly.JavaScript.ORDER_ATOMIC);
    if (b == "register") {
        var c = 'hw_server.getCommandMap().register("",' + a + ")";
        return [c, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
        if (b == "clearCommands") {
            var c = "hw_server.getCommandMap().clearCommands();\n";
            return c
        } else {
            if (b == "getCommand") {
                var c = "hw_server.getCommandMap().getCommand(" + d + ")";
                return [c, Blockly.JavaScript.ORDER_ATOMIC]
            } else {
                if (b == "dispatch" || b == "tabComplete") {
                    var c = "hw_server.getCommandMap()." + option + "(" + e + "," + d + ")toArray()";
                    return [c, Blockly.JavaScript.ORDER_ATOMIC]
                }
            }
        }
    }
};

Blockly.JavaScript['sys_command_unregister'] = function (c) {		//not test
    var a = Blockly.JavaScript.valueToCode(c, "command", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".unregister(hw_server.getCommandMap());\n";
    return b
};
//sys end


//map start
Blockly.JavaScript['sys_createMap'] = function (b) {
    var a = "{}";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['sys_getvalue_from_map'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "VAR", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "propertyName", Blockly.JavaScript.ORDER_ATOMIC);
    var b = c + "[" + a + "]";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_setvalue_to_map'] = function (e) {
    var d = Blockly.JavaScript.valueToCode(e, "VAR", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "propertyName", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(e, "valueName", Blockly.JavaScript.ORDER_ATOMIC);
    var b = d + "[" + a + "] = " + c + ";\n";
    return b
};

Blockly.JavaScript['sys_delkey_from_map'] = function (d) {
    var c = Blockly.JavaScript.valueToCode(d, "VAR", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "propertyName", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "delete " + c + "[" + a + "];\n";
    return b
};

Blockly.JavaScript['sys_map_count'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "String(Object.keys(" + a + ").length)";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['sys_getpersist_user'] = function (c) {
    var a = Blockly.JavaScript.variableDB_.getName(c.getFieldValue("VAR"), Blockly.Variables.NAME_TYPE);
    var b = a + ' = persist(((player)).getName() + "_" + "' + a + '", {});\n';
    return b
};

Blockly.JavaScript['sys_savepersist'] = function (c) {
    var a = Blockly.JavaScript.variableDB_.getName(c.getFieldValue("date"), Blockly.Variables.NAME_TYPE);
    var b = 'persist(((player)).getName()+ "_" + "' + a + '", ' + a + ",true);\n";
    return b
};
//map end

Blockly.JavaScript['checkObjectEqual'] = function (e) {
    var b = Blockly.JavaScript.valueToCode(e, "A", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(e, "B", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.provideFunction_("objectEquals", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(obj,anotherObj) {", "   try {", "        return obj.equals(anotherObj);", "    } catch (e) {", "        if (typeof obj == 'object') {", "            if (typeof anotherObj != 'object') {", "                return false;", "            }", "            for (var i in obj) {", "                var temp_a = obj[i];", "                var temp_b = anotherObj[i];", "                if (!equals(temp_a, temp_b)) {", "                    return false;", "                }", "            }", "            return true;", "       }", "        return obj == anotherObj;", "    }", "}"]);
    var c = d + "(" + b + ", " + a + ")";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entity_naturaldamage'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "entity", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "damage", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "if ( " + a + " instanceof hw_entity.Damageable) {\n";
    b += a + ".damage(" + c + ")\n";
    b += "}";
    return b
};

Blockly.JavaScript['entity_DamageFromEntity'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "damager", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(d, "victim", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(d, "damage", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "if ( " + e + " instanceof hw_entity.Damageable) {\n";
    b += e + ".damage(" + c + "," + a + ");\n";
    b += "}";
    return b
};

Blockly.JavaScript['isInstanceOf'] = function (d) {
    var a = Blockly.JavaScript.valueToCode(d, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
    var c = d.getFieldValue("class");
    var b = a + " instanceof hw_entity." + c;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['inventoryTypes'] = function (c) {
    var a = c.getFieldValue("option");
    var b = "hw_event.inventory.InventoryType." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_inventory_clear'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getInventory().clear();\n";
    return a
};

Blockly.JavaScript['item_inventory'] = function (f) {
    var e = f.getFieldValue("action");
    var b = Blockly.JavaScript.valueToCode(f, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "count", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "items", Blockly.JavaScript.ORDER_ATOMIC);
    a = a.replace("(1)", "");
    var c = "hw_inventory(" + b + ")." + e + "(" + a + "(" + d + "));\n";
    return c
};


//0706
Blockly.JavaScript['items_weapon'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_armor'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_potion'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['items_musicdiscs'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};
Blockly.JavaScript['items_architecture'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_decorate'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_food'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['items_tool'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['items_all'] = function (c) {
    var b = c.getFieldValue("item");
    var a = "hw_items." + b + "(1)";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['worldTypes'] = function (c) {
    var a = c.getFieldValue("t");
    var b = "org.bukkit.WorldType." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['environmentTypes'] = function (c) {
    var a = c.getFieldValue("e");
    var b = "org.bukkit.World.Environment." + a;
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['createNewWorld'] = function (g) {
    var f = Blockly.JavaScript.valueToCode(g, "wn", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(g, "b", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(g, "wt", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(g, "ws", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(g, "we", Blockly.JavaScript.ORDER_ATOMIC);
    var e = "new org.bukkit.WorldCreator(" + f + ")";
    if (c != "null") {
        e = e + ".generateStructures(" + c + ")"
    }
    if (a != "null") {
        e = e + ".type(" + a + ")"
    }
    if (b != "null") {
        e = e + ".seed(" + b + ")"
    }
    if (d != "null") {
        e = e + ".environment(" + d + ")"
    }
    e = e + ".createWorld();\n";
    return [e, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['difficultyTypes'] = function (c) {
    var b = c.getFieldValue("d");
    var a = "org.bukkit.Difficulty." + b;
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['setWorldProperty'] = function (e) {
    var a = Blockly.JavaScript.valueToCode(e, "name", Blockly.JavaScript.ORDER_ATOMIC);
    var c = e.getFieldValue("f");
    var b = Blockly.JavaScript.valueToCode(e, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var d;
    if (c == "Fd") {
        d = a + ".setDifficulty(" + b + ");\n";
        return d
    }
    if (c == "Fp") {
        d = a + ".setPVP(" + b + ");\n";
        return d
    }
    if (c == "Fksm") {
        d = a + ".setKeepSpawnInMemory(" + b + ");\n";
        return d
    }
    if (c == "Fsl") {
        d = a + ".setSpawnLocation(" + b + ");\n";
        return d
    }
    if (c == "Ftas") {
        d = a + ".setTicksPerAnimalSpawns(" + b + ");\n";
        return d
    }
    if (c == "Ftms") {
        d = a + ".setTicksPerMonsterSpawns(" + b + ");\n";
        return d
    }
    if (c == "Fsml") {
        d = a + ".setMonsterSpawnLimit(" + b + ");\n";
        return d
    }
    if (c == "Fsal") {
        d = a + ".setAnimalSpawnLimit(" + b + ");\n";
        return d
    }
    if (c == "Fwsal") {
        d = a + ".setWaterAnimalSpawnLimit(" + b + ");\n";
        return d
    }
};

Blockly.JavaScript['createTheWorld'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "cr", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".createWorld()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['unloadWorld'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "world", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(d, "b", Blockly.JavaScript.ORDER_ATOMIC);
    var c = "hw_server.unloadWorld(" + b + ",Boolean(" + a + "));\n";
    return c
};

Blockly.JavaScript['worldArrays'] = function (b) {
    var a = "hw_server.getWorlds().toArray()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['getSpawnLocation'] = function (c) {
    var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
    var a = b + ".getSpawnLocation()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['getWorldByName'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "get", Blockly.JavaScript.ORDER_ATOMIC);
    var b = "org.bukkit.Bukkit.getWorld(" + a + ")";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['worlds_settingWorldProperty'] = function (d) {
    var b = Blockly.JavaScript.valueToCode(d, "w", Blockly.JavaScript.ORDER_ATOMIC);
    var a = d.getFieldValue("t");
    var c = b + "." + a + "()";
    return [c, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['block_method'] = function (e) {
    var f = Blockly.JavaScript.valueToCode(e, "block", Blockly.JavaScript.ORDER_ATOMIC);
    var a = e.getFieldValue("OPTION");
    var d = a.split("_");
    var b = "";
    if (d[1] == "input") {
        var c = Blockly.JavaScript.valueToCode(e, "VALUE", Blockly.JavaScript.ORDER_ATOMIC);
        b = f + "." + d[0] + "(" + c + ")";
        if (d[3] == "no") {
            return b + ";\n"
        } else {
            return [b, Blockly.JavaScript.ORDER_ATOMIC]
        }
    } else {
        b = f + "." + d[0] + "()";
        if (d[3] == "no") {
            return b + ";\n"
        } else {
            return [b, Blockly.JavaScript.ORDER_ATOMIC]
        }
    }
};

//0710
Blockly.JavaScript['event_player_itemconsume_item'] = function (b) {
    var a = "event.getItem()";
    return [a, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['createPotionEffect'] = function (f) {
    var c = Blockly.JavaScript.valueToCode(f, "type", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "duration", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "amplifier", Blockly.JavaScript.ORDER_ATOMIC);
    var a = Blockly.JavaScript.valueToCode(f, "ambient", Blockly.JavaScript.ORDER_ATOMIC);
    var e = "new hw_potion.PotionEffect(" + c + ",(" + d + " * 20)," + b + "," + a + ")";
    return [e, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_type'] = function (c) {
    var a = Blockly.JavaScript.valueToCode(c, "item", Blockly.JavaScript.ORDER_ATOMIC);
    var b = a + ".getType()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
};



Blockly.JavaScript['items_addtinyshapedrecipe_itemstack_office'] = function (f) {
    var l = Blockly.JavaScript.valueToCode(f, "recipe_a", Blockly.JavaScript.ORDER_ATOMIC);
    var j = Blockly.JavaScript.valueToCode(f, "recipe_b", Blockly.JavaScript.ORDER_ATOMIC);
    var i = Blockly.JavaScript.valueToCode(f, "recipe_c", Blockly.JavaScript.ORDER_ATOMIC);
    var h = Blockly.JavaScript.valueToCode(f, "recipe_d", Blockly.JavaScript.ORDER_ATOMIC);
    var g = Blockly.JavaScript.valueToCode(f, "recipe_e", Blockly.JavaScript.ORDER_ATOMIC);
    var e = Blockly.JavaScript.valueToCode(f, "recipe_f", Blockly.JavaScript.ORDER_ATOMIC);
    var d = Blockly.JavaScript.valueToCode(f, "recipe_g", Blockly.JavaScript.ORDER_ATOMIC);
    var c = Blockly.JavaScript.valueToCode(f, "recipe_h", Blockly.JavaScript.ORDER_ATOMIC);
    var b = Blockly.JavaScript.valueToCode(f, "recipe_i", Blockly.JavaScript.ORDER_ATOMIC);
    var n = Blockly.JavaScript.valueToCode(f, "recipe_out", Blockly.JavaScript.ORDER_ATOMIC);
    var a = "new hw_inventory_pg.ShapedRecipe(" + n + ")";
    var m = ["", "", ""];
    var k = [];
    if (l != "null" && l != "") {
        m[0] = String(m[0]) + String("a");
        k.push('.setIngredient("a",' + l + ".getData())")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (j != "null" && j != "") {
        m[0] = String(m[0]) + String("b");
        k.push('.setIngredient("b",' + j + ".getData())")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (i != "null" && i != "") {
        m[0] = String(m[0]) + String("c");
        k.push('.setIngredient("c",' + i + ".getData())")
    } else {
        m[0] = String(m[0]) + String(" ")
    }
    if (h != "null" && h != "") {
        m[1] = String(m[1]) + String("d");
        k.push('.setIngredient("d",' + h + ".getData())")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (g != "null" && g != "") {
        m[1] = String(m[1]) + String("e");
        k.push('.setIngredient("e",' + g + ".getData())")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (e != "null" && e != "") {
        m[1] = String(m[1]) + String("f");
        k.push('.setIngredient("f",' + e + ".getData())")
    } else {
        m[1] = String(m[1]) + String(" ")
    }
    if (d != "null" && d != "") {
        m[2] = String(m[2]) + String("g");
        k.push('.setIngredient("g",' + d + ".getData())")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    if (c != "null" && c != "") {
        m[2] = String(m[2]) + String("h");
        k.push('.setIngredient("h",' + c + ".getData())")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    if (b != "null" && b != "") {
        m[2] = String(m[2]) + String("i");
        k.push('.setIngredient("i",' + b + ".getData())")
    } else {
        m[2] = String(m[2]) + String(" ")
    }
    a = a + '.shape(["' + m.join('","') + '"])' + k.join("");
    a = "hw_server.addRecipe(" + a + ");\n";
    return a
};

Blockly.JavaScript['removeSpecialAmountInItemInventory'] = function (block) {
  var f = Blockly.JavaScript.valueToCode(block, "inv", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(block, "num", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var h = Blockly.JavaScript.valueToCode(block, "byte", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(block, "num2", Blockly.JavaScript.ORDER_ATOMIC);
  var e = Blockly.JavaScript.provideFunction_("removeInvWithTypeNumber", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(inv,type,num,num2,byte) {", "var sum = num;", " for(var i_list = 0;i_list <=num2;i_list ++){", "var i = inv.getItem(i_list);", " if(i != null){", " if(i.getType() == type && i.getDurability() == byte){", "if(sum < i.getAmount()){", "var a = i;", "  a.setAmount(Number(i.getAmount()) - sum);", "inv.setItem(i_list,a)", "sum = 0;", " }else if(sum == i.getAmount()){", "sum = 0;", "inv.clear(i_list);", "}else{", "sum -= Number(i.getAmount());", "inv.clear(i_list);", "}", "if(sum <= 0)break;", " }", "}", "}", "}"]);
  var d = String(e) + "(" + f + "," + b + "," + a + "," + c + "," + h + ");\n";
  return d;
};

Blockly.JavaScript['checkWhetherExistSeveralMaterials'] = function (block) {
  var inv = Blockly.JavaScript.valueToCode(block, "inventory", Blockly.JavaScript.ORDER_ATOMIC);
  var num = Blockly.JavaScript.valueToCode(block, "number", Blockly.JavaScript.ORDER_ATOMIC);
  var type = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var byte = Blockly.JavaScript.valueToCode(block, "byte", Blockly.JavaScript.ORDER_ATOMIC);
  var func = Blockly.JavaScript.provideFunction_("hasAmountTypeNumber", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(inv,type,num,byte) {", "var sum = 0;", " for(var i_list in inv.getContents()){", "var i = inv.getContents()[i_list]", " if(i != null){", " if(i.getType() == type && i.getDurability() == byte){", "sum += Number(i.getAmount());", " }", "}", "}", "  if (sum >= num) {", "  return true;", " }else{", "  return false;", " }}"]);
  var code = String(func) + "(" + inv + "," + type + "," + num + "," + byte + ")";
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getTargetMaterialAmount'] = function (block) {
  var inv = Blockly.JavaScript.valueToCode(block, "inv", Blockly.JavaScript.ORDER_ATOMIC);
  var name = Blockly.JavaScript.valueToCode(block, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
  var func = Blockly.JavaScript.provideFunction_("getSpecialInvTypeNumber", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(inv,type) {", "var sum = 0;", " for(var i_list in inv.getContents()){", "var i = inv.getContents()[i_list]", " if(i != null){", " if(i.getType() == type){", "sum += Number(i.getAmount());", " }", "}", "}", "  return sum;", " }"]);
  var code = String(func) + "(" + inv + "," + name + ")";
  return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['modifyTemporaryVariable'] = function (block) {
  var name = Blockly.JavaScript.variableDB_.getName(block.getFieldValue("VAR"), Blockly.Variables.NAME_TYPE);
  var value = Blockly.JavaScript.valueToCode(block, "value", Blockly.JavaScript.ORDER_ATOMIC);
  var code = name + " = " + value + ";\n";
  return code;
};

Blockly.JavaScript['createTemporaryVariable'] = function (block) {
  var name = Blockly.JavaScript.variableDB_.getName(block.getFieldValue("VAR"), Blockly.Variables.NAME_TYPE);
  var value = Blockly.JavaScript.valueToCode(block, "value", Blockly.JavaScript.ORDER_ATOMIC);
  var code = "var " + name + " = " + value + ";\n";
  return code;
};

Blockly.JavaScript['entitys_method'] = function (d) {
  var a = Blockly.JavaScript.valueToCode(d, "entity", Blockly.JavaScript.ORDER_ATOMIC);
  var c = d.getFieldValue("method");
  var b = a + "." + c + "()";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_method_loc'] = function (c) {
  var a = Blockly.JavaScript.valueToCode(c, "LivingEntity", Blockly.JavaScript.ORDER_ATOMIC);
  var b = a + ".getLocation()";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['entitys_method_type'] = function (block) {
  var entity = Blockly.JavaScript.valueToCode(block, "LivingEntity", Blockly.JavaScript.ORDER_ATOMIC);
  var code = entity + ".getType()";
  return [code, Blockly.JavaScript.ORDER_ATOMIC];
};

Blockly.JavaScript['getOrSetItemStackMetadata'] = function (e) {
  var a = e.getFieldValue("OPTION1");
  var c = Blockly.JavaScript.valueToCode(e, "itemstack", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(e, "itemMeta", Blockly.JavaScript.ORDER_ATOMIC);
  if (a == "get") {
    var b = c + ".getItemMeta()";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
  } else {
    var b = c + ".setItemMeta(" + d + ");\n";
    return b
  }
};

Blockly.JavaScript['items_bookItemMetaCheckProperty'] = function (d) {
  var b = Blockly.JavaScript.valueToCode(d, "item", Blockly.JavaScript.ORDER_ATOMIC);
  var a = d.getFieldValue("OPTION1");
  var c = b + "." + a + "()";
  return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_bookitemMetaOperator'] = function (e) {
  var b = Blockly.JavaScript.valueToCode(e, "itemMeta", Blockly.JavaScript.ORDER_ATOMIC);
  var h = Blockly.JavaScript.valueToCode(e, "pagetext", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(e, "text", Blockly.JavaScript.ORDER_ATOMIC);
  var g = Blockly.JavaScript.valueToCode(e, "Generation", Blockly.JavaScript.ORDER_ATOMIC);
  var f = Blockly.JavaScript.valueToCode(e, "pagecount", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(e, "array", Blockly.JavaScript.ORDER_ATOMIC);
  var i = e.getFieldValue("OPTION1");
  if (i == "addPage") {
    var c = b + "." + i + "(" + h + ");\n";
    return c
  } else {
    if (i == "getAuthor" || i == "getTitle" || i == "getPages" || i == "getGeneration") {
      var c = b + "." + i + "()";
      return [c, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
      if (i == "getPage") {
        var c = b + "." + i + "(" + f + ")";
        return [c, Blockly.JavaScript.ORDER_ATOMIC]
      } else {
        if (i == "setAuthor" || i == "setTitle") {
          var c = b + "." + i + "(" + a + ");\n";
          return c
        } else {
          if (i == "setGeneration") {
            var c = b + "." + i + "(" + g + ");\n";
            return c
          } else {
            if (i == "setPage") {
              var c = b + "." + i + "(" + f + "," + a + ");\n";
              return c
            } else {
              if (i == "setPages") {
                var c = b + "." + i + "(" + d + ");\n";
                return c
              }
            }
          }
        }
      }
    }
  }
};

Blockly.JavaScript['item_potionItemMetaOperator'] = function (e) {
  var a = Blockly.JavaScript.valueToCode(e, "itemMeta", Blockly.JavaScript.ORDER_ATOMIC);
  var c = e.getFieldValue("OPTION1");
  var b = Blockly.JavaScript.valueToCode(e, "PotionEffectType", Blockly.JavaScript.ORDER_ATOMIC);
  if (c == "hasCustomEffect") {
    var d = a + ".hasCustomEffect(" + b + ")";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
  } else {
    if (c == "removeCustomEffect") {
      var d = a + ".removeCustomEffect(" + b + ");\n";
      return d
    } else {
      if (c == "clearCustomEffects") {
        var d = a + ".clearCustomEffects();\n";
        return d
      } else {
        if (c == "getCustomEffects") {
          var d = "array2jsArray(" + a + ".getCustomEffects())";
          return [d, Blockly.JavaScript.ORDER_ATOMIC]
        } else {
          if (c == "setMainEffect") {
            var d = a + ".setMainEffect(" + b + ");\n";
            return d
          }
        }
      }
    }
  }
  return d
};

Blockly.JavaScript['item_potionItemMetaAddingData'] = function (e) {
  var a = Blockly.JavaScript.valueToCode(e, "itemmeta", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(e, "potion", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(e, "boolean", Blockly.JavaScript.ORDER_ATOMIC);
  var d = a + ".addCustomEffect(" + b + "," + c + ");\n";
  return d
};

Blockly.JavaScript['item_fireworkItemMetaOperator'] = function (e) {
  var a = Blockly.JavaScript.valueToCode(e, "FireWork", Blockly.JavaScript.ORDER_ATOMIC);
  var c = (e.getFieldValue("type") || "").split("_")[0];
  var d = Blockly.JavaScript.valueToCode(e, "input", Blockly.JavaScript.ORDER_ATOMIC);
  var b = a + "." + (c) + "(" + d + ");\n";
  if (c == "getEffects") {
    b = "array2jsArray(" + a + ".getEffects().toArray())";
    return [b, Blockly.JavaScript.ORDER_ATOMIC]
  } else {
    if (c == "getPower") {
      b = a + ".getPower()";
      return [b, Blockly.JavaScript.ORDER_ATOMIC]
    } else {
      if (c == "hasEffects") {
        b = a + ".hasEffects()";
        return [b, Blockly.JavaScript.ORDER_ATOMIC]
      }
    }
  }
  return b
};

Blockly.JavaScript['item_getMapWorld'] = function(c) {
  var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
  var b = a + ".getWorld()";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['item_sendMapToUser'] = function(c) {
  var b = Blockly.JavaScript.valueToCode(c, "player", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(c, "mapview", Blockly.JavaScript.ORDER_ATOMIC);
  var a = b + ".sendMap(" + d + ")";
  return [a, Blockly.JavaScript.ORDER_NONE]
};

Blockly.JavaScript['item_createWorldMap'] = function(j) {
  var f = Blockly.JavaScript.valueToCode(j, "scale", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(j, "x", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(j, "z", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(j, "world", Blockly.JavaScript.ORDER_ATOMIC);
  var h = Blockly.JavaScript.provideFunction_("buildWorldMap", ["function " + Blockly.JavaScript.FUNCTION_NAME_PLACEHOLDER_ + "(world,x,z,scale) {", "  var mapview = hw_server.createMap(world);", "  if(x != null){", "    mapview.setCenterX(x);", "  }", "  if(z != null){", "    mapview.setCenterX(z);", "  }", "  if(scale != null){", "    mapview.setScale(scale);", "  }", "  return mapview;", "}"]);
  var g = String(h) + "(" + c + "," + d + "," + b + "," + f + ")";
  return [g, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['item_worldMapScale'] = function(d) {
  var b = d.getFieldValue("OPTION1");
  var c = "hw_worldMap.MapView.Scale." + b;
  return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['item_baseItemMetaCreate'] = function (b) {
  var a = "new hw_inventory_pg.ItemStack(hw_items.dragonEgg(1).getType(),1)";
  return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['item_mapItemMetaOperator'] = function (e) {
  var c = Blockly.JavaScript.valueToCode(e, "map", Blockly.JavaScript.ORDER_ATOMIC);
  var a = e.getFieldValue("OPTION1");
  var d = Blockly.JavaScript.valueToCode(e, "value", Blockly.JavaScript.ORDER_ATOMIC);
  var b = c + "." + a + "(";
  if (new RegExp("^set", "").test(a)) {
    b = b + d + ");\n";
    return b
  }
  b = b + ")";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};


Blockly.JavaScript['items_headItemMetaOperator'] = function (e) {
  var b = Blockly.JavaScript.valueToCode(e, "itemMeta", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(e, "name", Blockly.JavaScript.ORDER_ATOMIC);
  var a = e.getFieldValue("OPTION1");
  if (a == "getOwner" || a == "hasOwner") {
    var d = b + "." + a + "()";
    return [d, Blockly.JavaScript.ORDER_ATOMIC]
  } else {
    if (a == "setOwner") {
      var d = b + "." + a + "(" + c + ");\n";
      return d
    }
  }
};

Blockly.JavaScript['worlds_createWorld'] = function (block) {
  var name = Blockly.JavaScript.valueToCode(block, "s_name", Blockly.JavaScript.ORDER_ATOMIC);
  var createStruct = Blockly.JavaScript.valueToCode(block, "b_createStruct", Blockly.JavaScript.ORDER_ATOMIC);
  var type = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var seed  = Blockly.JavaScript.valueToCode(block, "seed", Blockly.JavaScript.ORDER_ATOMIC);
  var env = Blockly.JavaScript.valueToCode(block, "env", Blockly.JavaScript.ORDER_ATOMIC);
  var code = "new hw_WorldCreator(" + name + ")";
  if (createStruct != "null") {
    code = code + ".generateStructures(" + createStruct + ")"
  }
  if (type != "null") {
    code = code + ".type(" + type + ")"
  }
  if (seed != "null") {
    code = code + ".seed(" + seed + ")"
  }
  if (env != "null") {
    code = code + ".environment(" + env + ")"
  }
  code = code + ".createWorld();\n";
  return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['worlds_newWorldCreator'] = function (c) {
  var a = Blockly.JavaScript.valueToCode(c, "name", Blockly.JavaScript.ORDER_ATOMIC);
  var b = "new hw_WorldCreator(" + a + ")";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['worlds_settingWorldCreator'] = function (d) {
  var c = Blockly.JavaScript.valueToCode(d, "creator", Blockly.JavaScript.ORDER_ATOMIC);
  var a = d.getFieldValue("F");
  var e = Blockly.JavaScript.valueToCode(d, "f", Blockly.JavaScript.ORDER_ATOMIC);
  var b;
  if (a == "Fb") {
    b = c + ".generateStructures(" + e + ");\n";
    return b
  }
  if (a == "Ft") {
    b = c + ".type(" + e + ");\n";
    return b
  }
  if (a == "Fs") {
    b = c + ".seed(" + e + ");\n";
    return b
  }
  if (a == "Fe") {
    b = c + ".environment(" + e + ");\n";
    return b
  }
  if (a == "Fg") {
    b = c + ".generator(" + e + ");\n";
    return b
  }
};

Blockly.JavaScript['worlds_settingWorldLocation'] = function (f) {
  var d = Blockly.JavaScript.valueToCode(f, "world", Blockly.JavaScript.ORDER_ATOMIC);
  var c = Blockly.JavaScript.valueToCode(f, "x", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(f, "y", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(f, "z", Blockly.JavaScript.ORDER_ATOMIC);
  var e = "new hw_location(" + d + "," + c + "," + b + "," + a + ")";
  return [e, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['worlds_entityListNearBy'] = function (e) {
  var b = Blockly.JavaScript.valueToCode(e, "location", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(e, "x", Blockly.JavaScript.ORDER_ATOMIC);
  var f = Blockly.JavaScript.valueToCode(e, "y", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(e, "z", Blockly.JavaScript.ORDER_ATOMIC);
  var code = (b == "" ? "hw_world" : b + ".getWorld()") + ".getNearbyEntities(" + b + ", " + a + ", " + f + ", " + d + ")==null ? null : " + (b == "" ? "hw_world" : b + ".getWorld()") + ".getNearbyEntities(" + b + ", " + a + ", " + f + ", " + d + ").toArray()";
  return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_createInventory02'] = function (block) {
  var a = Blockly.JavaScript.valueToCode(block, "type", Blockly.JavaScript.ORDER_ATOMIC);
  var d = Blockly.JavaScript.valueToCode(block, "player", Blockly.JavaScript.ORDER_ATOMIC);
  var b = Blockly.JavaScript.valueToCode(block, "title", Blockly.JavaScript.ORDER_ATOMIC);
  var c = "hw_server.createInventory(" + d + "," + a + "," + b + ")";
  return [c, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_InventoryEnum'] = function (c) {
  var a = c.getFieldValue("option");
  var code = "hw_event.inventory.InventoryType." + a;
  return [code, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['items_getInventoryType'] = function (c) {
  var a = Blockly.JavaScript.valueToCode(c, "inventory", Blockly.JavaScript.ORDER_ATOMIC);
  var b = a + ".getType()";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['getOnesTabListName'] = function(c) {
  var a = Blockly.JavaScript.valueToCode(c, "NAME", Blockly.JavaScript.ORDER_ATOMIC);
  var b = a + ".getPlayerListName()";
  return [b, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['setOnesTabListName'] = function(d) {
  var c = Blockly.JavaScript.valueToCode(d, "player", Blockly.JavaScript.ORDER_ATOMIC);
  var a = Blockly.JavaScript.valueToCode(d, "listname", Blockly.JavaScript.ORDER_ATOMIC);
  var b = c + ".setPlayerListName(" + a + ");\n";
  return b
};

Blockly.JavaScript['logic_try_catch_finally'] = function (e) {
  var b = Blockly.JavaScript.statementToCode(e, "tryToDoSomething");
  var d = Blockly.JavaScript.statementToCode(e, "catchSomething");
  var a = Blockly.JavaScript.statementToCode(e, "finallyDoSomething");
  var c = "try {\n" + b + "} catch (e) {\n" + d + "}";
  if (a != "") {
    c = c + " finally {\n" + a + "}"
  }
  c = c + "\n";
  return c
};

Blockly.JavaScript['logic_getexception'] = function (b) {
  var a = "e";
  return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['getExceptionLineNumber'] = function (b) {
  var a = "e.lineNumber";
  return [a, Blockly.JavaScript.ORDER_ATOMIC]
};

Blockly.JavaScript['logic_throwexception'] = function (c) {
  var a = Blockly.JavaScript.valueToCode(c, "exception", Blockly.JavaScript.ORDER_ATOMIC);
  if (a != "e" && a.indexOf("new ") == -1) {
    var b = "throw new Error(" + a + ");\n"
  } else {
    var b = "throw " + a + ";\n"
  }
  return b
};




