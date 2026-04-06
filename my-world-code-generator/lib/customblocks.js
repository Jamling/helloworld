/************************************************************************
 ## Blockly-Minecraft blocks
 Lauro Canonica: Original author (Devoxx4kids Lugano 2015.04)

 Contains the description of the Minecraft blocks for Blockly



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

//Naturally generated and created material blocks http://minecraft.gamepedia.com/Block
var materials = getObjNames(Blockly.Msg.OBJNAMES, [0, 1, 2, 3, 4, 7, 8, 10, 12, 13, 14, 15, 16, 17, 18, 20, 21, 24, 27, 31, 32, 37, 38, 39, 40, 41, 44, 46, 49, 51, 55, 56, 65, 66, 73, 78, 79, 80, 81, 82, 83, 85, 86, 93, 99, 100, 103, 106, 110, 111, 129, 152, 159, 161, 162, 172, 174, 175]);

//http://minecraft.gamepedia.com/Tools
var items_tools = getObjNames(Blockly.Msg.ITEMS_NAMES, ['diamondAxe', 'diamondHoe', 'diamondSpade', 'diamondPickaxe', 'shears', 'flintAndSteel', 'fishingRod', 'bed', 'torch']);

//http://minecraft.gamepedia.com/Food -> Vegetarian diet :-)
var items_food = getObjNames(Blockly.Msg.ITEMS_NAMES, ['carrot', 'potato', 'cocoa', 'apple', 'melon', 'sugar', 'milkBucket', 'egg', 'wheat', 'pumpkin']);

//http://minecraft.gamepedia.com/Transportation
var items_transportation = getObjNames(Blockly.Msg.ITEMS_NAMES, ['rails', 'poweredRail', 'redstoneTorchOn', 'minecart']);

//http://minecraft.gamepedia.com/Armor
var items_weapons_armor = getObjNames(Blockly.Msg.ITEMS_NAMES, ['bow', 'arrow', 'diamondSword', 'diamondBoots', 'diamondChestplate', 'diamondHelmet', 'diamondLeggings' ]);

//Spawn passive and pameable animals http://minecraft.gamepedia.com/Mob
var animals = getObjNames(Blockly.Msg.ANIMALS_NAMES, ['BAT', 'CHICKEN', 'COW', 'PIG', 'RABBIT', 'WOLF', 'SHEEP', 'HORSE', 'OCELOT']);

//ly

// extract objects translation names from their ids/names
function getObjNames(list, ids) {
    var shortList = [];
    var id = '';
    var i = 0;
    if (list === undefined) {
        //TODO - switch to english translation file in case of a non-existent translation
        for (i = 0; i < ids.length; i++) {
            id = '';
            if (typeof (ids[i]) == "number") {
                id = "'" + ids[i] + "'";
            } else {
                id = ids[i];
            }
            shortList[i] = [ids[i], id];
        }
    } else {
        for (i = 0; i < ids.length; i++) {
            id = '';
            if (typeof (ids[i]) == "number") {
                id = "'" + ids[i] + "'";
            } else {
                id = ids[i];
            }
            shortList[i] = [list[ids[i]], id];
        }
    }
    return shortList;
}

Blockly.Blocks['mainWithVar'] = {
    init: function () {
        this.appendStatementInput("statements")
            .setCheck("")
            .appendField(Blockly.Msg.DRONE)
            .appendField(new Blockly.FieldTextInput(""), "param");
        this.setInputsInline(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_DRONE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#drone-plugin');
    }
};

Blockly.Blocks['main'] = {
    init: function () {
        this.appendStatementInput("statements")
            .setCheck("")
            .appendField(Blockly.Msg.DRONE)
            .appendField(new Blockly.FieldTextInput(""), "param");
        this.setInputsInline(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_DRONE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#drone-plugin');
    }
};

Blockly.Blocks['drone'] = {
    init: function () {
        this.appendStatementInput("statements")
            .setCheck("")
            .appendField(Blockly.Msg.DRONE)
            .appendField(new Blockly.FieldTextInput(""), "param");
        this.setInputsInline(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_DRONE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#drone-plugin');
    }
};

Blockly.Blocks['materials'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.MATERIALS)
            .appendField(new Blockly.FieldDropdown(materials), "material");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_MATERIALS);
        this.setHelpUrl('http://minecraft.gamepedia.com/Block');
    }
};

Blockly.Blocks['animals'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.ANIMALS)
            .appendField(new Blockly.FieldDropdown(animals), "animal");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_ANIMALS);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#entities-module');
    }
};

Blockly.Blocks['drone_move'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.MOUVEMENT)
            .appendField(
                new Blockly.FieldDropdown([
                    [Blockly.Msg.MOUVEMENT_UP, "up()"],
                    [Blockly.Msg.MOUVEMENT_DOWN, "down()"],
                    [Blockly.Msg.MOUVEMENT_FWD, "fwd()"],
                    [Blockly.Msg.MOUVEMENT_BACK, "back()"],
                    [Blockly.Msg.MOUVEMENT_RIGHT, "right()"],
                    [Blockly.Msg.MOUVEMENT_LEFT, "left()"],
                    [Blockly.Msg.MOUVEMENT_TURN_RIGHT, "turn()"],
                    [Blockly.Msg.MOUVEMENT_TURN_LEFT, "turn(2)"],
                    [Blockly.Msg.MOUVEMENT_BACKTOSTART, "move('start')"],
                    [Blockly.Msg.MOUVEMENT_SAVESTART, "chkpt('start')"]
                ]), "direction");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_DRONEMOVE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#drone-movement');
    }
};

Blockly.Blocks['rectangle'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.RECTANGLE);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([
                [Blockly.Msg.EMPTY, "0"],
                [Blockly.Msg.FULL, " "]
            ]), "fill");
        this.appendValueInput("width").setCheck("Number")
            .appendField(Blockly.Msg.WIDTH);
        this.appendValueInput("lenght").setCheck("Number")
            .appendField(Blockly.Msg.LENGTH);
        this.appendDummyInput()
            .appendField(Blockly.Msg.MATERIAL)
            .appendField(new Blockly.FieldDropdown(materials), "material");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_RECTANGLE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#dronebox-method');
    }
};

Blockly.Blocks['circle'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.CIRCLE);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([
                [Blockly.Msg.EMPTY, "0"],
                [Blockly.Msg.FULL, " "]
            ]), "fill");
        this.appendValueInput("radius").setCheck("Number")
            .appendField(Blockly.Msg.RADIUS);
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown(materials), "material");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_CIRCLE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#dronecylinder-method');
    }
};

Blockly.Blocks['delete'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.DELETE);
        this.appendValueInput("width").setCheck("Number")
            .appendField(Blockly.Msg.WIDTH);
        this.appendValueInput("height").setCheck("Number")
            .appendField(Blockly.Msg.HEIGHT);
        this.appendValueInput("lenght").setCheck("Number")
            .appendField(Blockly.Msg.LENGTH);
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(0);
        this.setTooltip(Blockly.Msg.TOOLTIP_DELETE);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#dronebox-method');
    }
};

Blockly.Blocks['inventory'] = {
    init: function () {
        this.appendStatementInput("statements")
            .setCheck("")
            .appendField(Blockly.Msg.INVENTORY)
            .appendField(new Blockly.FieldTextInput(""), "param");
        this.setInputsInline(true);
        this.setColour(65);
        this.setTooltip(Blockly.Msg.TOOLTIP_INVENTORY);
        this.setHelpUrl('https://github.com/walterhiggins/ScriptCraft/blob/master/docs/API-Reference.md#inventory-module');
    }
};

Blockly.Blocks['tools'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.ITEMS_TOOLS)
            .appendField(new Blockly.FieldDropdown(items_tools), "item");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(65);
        this.setTooltip(Blockly.Msg.TOOLTIP_TOOLS);
        this.setHelpUrl('http://minecraft.gamepedia.com/Tools');
    }
};

Blockly.Blocks['food'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.ITEMS_FOOD)
            .appendField(new Blockly.FieldDropdown(items_food), "item");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(65);
        this.setTooltip(Blockly.Msg.TOOLTIP_FOOD);
        this.setHelpUrl('http://minecraft.gamepedia.com/Food');
    }
};

Blockly.Blocks['transportation'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.ITEMS_TRANSPORTATION)
            .appendField(new Blockly.FieldDropdown(items_transportation), "item");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(65);
        this.setTooltip(Blockly.Msg.TOOLTIP_TRANSPORTATION);
        this.setHelpUrl('http://minecraft.gamepedia.com/Transportation');
    }
};

Blockly.Blocks['weapons_armor'] = {
    init: function () {
        this.appendDummyInput()
            .appendField(Blockly.Msg.ITEMS_WEAPONS_ARMOR)
            .appendField(new Blockly.FieldDropdown(items_weapons_armor), "item");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(65);
        this.setTooltip(Blockly.Msg.TOOLTIP_WEAPONS_ARMOR);
        this.setHelpUrl('http://minecraft.gamepedia.com/Armor');
    }
};

Blockly.Blocks['player_sendMessage'] = {
    init: function () {
        this.appendValueInput("message").setCheck(null).appendField("发消息");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip('当前玩家发送消息');
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
    }
};

Blockly.Blocks['world_livingentities'] = {
    init: function () {
        this.appendDummyInput().appendField("所有生物列表");
        this.setInputsInline(false);
        this.setOutput(true, "Array");
        this.setColour(355);
        this.setTooltip("获得所有的生物，并且放入一个列表中");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_entities'] = {
    init: function () {
        this.appendDummyInput().appendField("所有实体列表");
        this.setInputsInline(false);
        this.setOutput(true, "Array");
        this.setColour(355);
        this.setTooltip("获得所有的实体，并且放入一个列表中");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_getlocation'] = {
    init: function () {
        this.appendValueInput("drone").setCheck(["player", "drone", "block", "blocks", "entity", "LivingEntity"]);
        this.appendDummyInput().appendField("位置");
        this.setOutput(true, "location");
        this.setColour(355);
        this.setTooltip("取得对象所在的位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['location_mousepos'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("");
        this.appendDummyInput().appendField("鼠标选中的块的位置");
        this.setInputsInline(true);
        this.setOutput(true, "location");
        this.setColour(355);
        this.setTooltip("取玩家用鼠标十字选中的块的位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_create_location'] = {
    init: function () {
        this.appendDummyInput().appendField("位置");
        this.appendValueInput("x").setCheck("Number").appendField("x");
        this.appendValueInput("y").setCheck("Number").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("z");
        this.setOutput(true, "location");
        this.setColour(355);
        this.setTooltip("填入位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['location_add'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("位置");
        this.appendDummyInput().appendField("加");
        this.appendValueInput("x").setCheck("Number").appendField("x");
        this.appendValueInput("y").setCheck("Number").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("z");
        this.setOutput(true, "location");
        this.setColour(355);
        this.setInputsInline(false);
        this.setTooltip("在原位置上增加");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_create_location_yp'] = {
    init: function () {
        this.appendValueInput("x").setCheck("Number").appendField("位置").appendField("x");
        this.appendValueInput("y").setCheck("Number").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("z");
        this.appendValueInput("yaw").setCheck("Number").appendField("航向角度°");
        this.appendValueInput("pitch").setCheck("Number").appendField("俯仰角度°");
        this.setOutput(true, "location");
        this.setColour(355);
        this.setTooltip("填入位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['location_add_yp'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("位置");
        this.appendDummyInput().appendField("加");
        this.appendValueInput("x").setCheck("Number").appendField("加 x");
        this.appendValueInput("y").setCheck("Number").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("z");
        this.appendValueInput("yaw").setCheck("Number").appendField("航向角度°");
        this.appendValueInput("pitch").setCheck("Number").appendField("俯仰角度°");
        this.setOutput(true, "location");
        this.setColour(355);
        this.setInputsInline(false);
        this.setTooltip("在原位置上增加");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['location_getdir'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("");
        this.appendDummyInput().appendField("的朝向");
        this.setInputsInline(true);
        this.setColour(355);
        this.setOutput(true, "Number");
        this.setTooltip("得到某个位置的朝向：0 = 东 , 1 = 南, 2 = 西, 3 = 北");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['location_getset'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("");
        var a = new Blockly.FieldDropdown([["加位置（返回位置）", "add_input_location_location"], ["加向量（返回位置）", "add_input_vector_location"], ["减位置（返回位置）", "subtract_input_location_location"], ["减向量（返回位置）", "subtract_input_vector_location"], ["转换成向量", "toVector_no_no_vector"], ["克隆自己", "clone_no_no_location"], ["距离（返回Number）", "distance_input_location_Number"], ["距离平方（返回Number）", "distanceSquared_input_location_Number"], ["所在的块", "getBlock_no_no_block"], ["得到X轴值", "getX_no_no_Number"], ["得到Y轴值", "getY_no_no_Number"], ["得到Z轴值", "getZ_no_no_Number"], ["得到俯仰角", "getPitch_no_no_Number"], ["得到航向", "getYaw_no_no_Number"], ["得到块X轴值", "getBlockX_no_no_Number"], ["得到块Y轴值", "getBlockY_no_no_Number"], ["得到块Z轴值", "getBlockZ_no_no_Number"], ["得到方向向量", "getDirection_no_no_vector"], ["设置方向向量（返回位置）", "setDirection_input_vector_location"], ["相乘（返回位置）", "multiply_input_Number_location"], ["设置X轴值", "setX_input_Number_no"], ["设置Y轴值", "setY_input_Number_no"], ["设置Z轴值", "setZ_input_Number_no"], ["设置俯仰角", "setPitch_input_Number_no"], ["设置航向", "setYaw_input_Number_no"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(355);
        this.setTooltip("位置的相关操作 减向量（返回位置） 得到块X轴值 距离（返回Number） 设置Z轴值 减位置（返回位置） 得到方向向量 转换成向量 得到航向 得到Z轴值 设置Y轴值 得到Y轴值 设置俯仰角 相乘（返回位置） 加位置（返回位置） 设置X轴值 克隆自己 得到X轴值 设置航向 加向量（返回位置） 所在的块 设置方向向量（返回位置） 距离平方（返回Number） 得到俯仰角 得到块Z轴值 得到块Y轴值")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var c = this.getFieldValue("OPTION");
        var b = a.split("_");
        if (b[1] == "input") {
            this.unplug(true, true);
            if (this.getInput("VALUE") == null) {
                this.appendValueInput("VALUE").setCheck(b[2])
            } else {
                this.getInput("VALUE").setCheck(b[2])
            }
            if (b[3] == "no") {
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true)
            } else {
                this.setOutput(true, b[3]);
                this.setPreviousStatement(false);
                this.setNextStatement(false)
            }
        } else {
            if(this.getInput("VALUE")) {
              this.removeInput("VALUE");
            }
            this.unplug(true, true);
            if (b[3] == "no") {
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true)
            } else {
                this.setOutput(true, b[3]);
                this.setPreviousStatement(false);
                this.setNextStatement(false)
            }
        }
    }
};

Blockly.Blocks['location_distance'] = {
    init: function () {
        this.appendValueInput("locationA").setCheck("location");
        this.appendDummyInput().appendField("与");
        this.appendValueInput("locationB").setCheck("location");
        this.appendDummyInput().appendField("的距离");
        this.setOutput(true, "Number");
        this.setColour(355);
        this.setTooltip("两个坐标之间的距离");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_explosion'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendDummyInput().appendField("发生爆炸");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("制造爆炸");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_lightning'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendDummyInput().appendField("引发闪电");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("引发闪电");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_fireworks'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendDummyInput().appendField("燃放烟花");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("在某个位置燃放烟花");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_generatetree'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendDummyInput().appendField("种").appendField(new Blockly.FieldDropdown([["金合欢树", "ACACIA"], ["大型橡木树", "BIG_TREE"], ["白桦树", "BIRCH"], ["普通橡木树", "TREE"], ["棕蘑菇", "BROWN_MUSHROOM"], ["丛林树", "JUNGLE"], ["可可树", "COCOA_TREE"], ["矮丛树", "JUNGLE_BUSH"], ["大型云杉树", "MEGA_REDWOOD"], ["深色橡树", "DARK_OAK"], ["红蘑菇", "RED_MUSHROOM"], ["红杉", "REDWOOD"], ["沼泽树", "SWAMP"], ["高白桦树", "TALL_BIRCH"], ["高云杉树", "TALL_REDWOOD"]]), "treeType");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_boolean_method'] = {
    init: function () {
        this.appendDummyInput().appendField("当前世界是否").appendField(new Blockly.FieldDropdown([["雨天", "hasStorm"], ["雷雨天", "isThundering"], ["允许动物", "getAllowAnimals"], ["允许怪物", "getAllowMonsters"], ["允许PVP", "getPVP"]]), "method");
        this.setOutput(true, "Boolean");
        this.setColour(355);
        this.setTooltip("世界的情况，返回真或假");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_number_method'] = {
    init: function () {
        this.appendDummyInput().appendField("当前世界的").appendField(new Blockly.FieldDropdown([["游戏累计时刻", "getFullTime"], ["游戏相对时刻", "getTime"], ["动物生成上限（每chunk）", "getAnimalSpawnLimit"], ["怪物生成上限（每chunk）", "getMonsterSpawnLimit"], ["水中动物生成上限（每chunk）", "getWaterAnimalSpawnLimit"], ["动物生成间隔的刻", "getTicksPerAnimalSpawns"], ["怪物生成间隔的刻", "getTicksPerMonsterSpawns"], ["最高高度", "getMaxHeight"], ["海平面的高度", "getSeaLevel"], ["雷电持续时间", "getThunderDuration"], ["天气持续时间", "getWeatherDuration"]]), "method");
        this.setOutput(true, "Number");
        this.setColour(355);
        this.setTooltip("世界中的各种值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_storm'] = {
    init: function () {
        this.appendDummyInput().appendField("设置天气").appendField(new Blockly.FieldDropdown([["降水", "true"], ["晴朗", "false"]]), "hasStorm");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("设置天气是否会有降水");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E5%A4%A9%E6%B0%94")
    }
};

Blockly.Blocks['world_boolean_method_set'] = {
    init: function () {
        this.appendDummyInput().appendField("设置").appendField(new Blockly.FieldDropdown([["允许动物和怪物", "setSpawnFlags"], ["PVP", "setPVP"], ["天气降水", "setStorm"], ["雷电", "setThundering"]]), "method");
        this.appendValueInput("val").setCheck("Boolean");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("设置世界的相关参数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_broadcast'] = {
    init: function () {
        this.appendValueInput("message").setCheck("String").appendField("发送广播");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("服务器内发送广播");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_number_method_set'] = {
    init: function () {
        this.appendDummyInput().appendField("设置").appendField(new Blockly.FieldDropdown([["游戏相对时刻", "setTime"], ["游戏累计时刻", "setFullTime"], ["动物生成上限（每chunk）", "setAnimalSpawnLimit"], ["怪物生成上限（每chunk）", "setMonsterSpawnLimit"], ["水中动物生成上限（每chunk）", "setWaterAnimalSpawnLimit"], ["动物生成间隔的刻", "setTicksPerAnimalSpawns"], ["怪物生成间隔的刻", "setTicksPerMonsterSpawns"], ["雷电持续时间", "setThunderDuration"], ["天气持续时间", "setWeatherDuration"]]), "method");
        this.appendValueInput("val").setCheck("Number");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("设置世界的相关参数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_spawn_arrow'] = {
    init: function () {
        this.appendDummyInput().appendField("生成箭");
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("directionx").setCheck("Number").appendField("方向x");
        this.appendValueInput("directiony").setCheck("Number").appendField("方向y");
        this.appendValueInput("directionz").setCheck("Number").appendField("方向z");
        this.appendValueInput("speed").setCheck("Number").appendField("速度");
        this.appendValueInput("spread").setCheck("Number").appendField("散布");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(355);
        this.setTooltip("创建发射物发射出去");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_time'] = {
    init: function () {
        this.appendDummyInput().appendField("当前世界的").appendField(new Blockly.FieldDropdown([["Minecraft秒", "realTime"], ["Minecraft刻", "minecraftTime"]]), "timeType");
        this.setOutput(true);
        this.setColour(355);
        this.setTooltip("获得游戏里的时间");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%97%A5%E5%A4%9C%E4%BA%A4%E6%9B%BF#.E6.97.B6.E9.97.B4.E6.8D.A2.E7.AE.97")
    }
};

//michael add start
Blockly.Blocks["blocks_setblock"] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("blockType").setCheck(["blocks", "Number", "String"]).appendField("放置");
        this.appendDummyInput().appendField("的块");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(330);
        this.setTooltip("在一个位置坐标上放块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }

};

Blockly.Blocks["blocks_setblock_res"] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("blockType").setCheck(["blocks", "Number", "String"]).appendField("放置");
        this.appendDummyInput().appendField("的块");
        this.setInputsInline(true);
        this.setOutput(true, "block");
        this.setColour(330);
        this.setTooltip("在一个位置坐标上放块并返回这个块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks["block_getblock_from_loc"] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("取");
        this.appendDummyInput().appendField("块");
        this.setOutput(true, "block");
        this.setColour(330);
        this.setTooltip("取一个位置的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['block_method_setget'] = {
    init: function () {
        this.appendValueInput("block").setCheck("block").appendField("块");
        var dropDownSource = new Blockly.FieldDropdown(
            [
                ["的块ID", "ret_Number_getTypeId"],
                ["的附加值", "ret_Number_getData"],
                ["的位置", "ret_location_getLocation"],
                ["的块状态", "ret_blockstate_getState"],
                ["的亮度水平（0-15）", "ret_Number_getLightLevel"],
                ["的来自天空的亮度", "ret_Number_getLightFromSky"],
                ["的来自附近块的亮度", "ret_Number_getLightFromBlocks"],
                ["的温度", "ret_Number_getTemperature"],
                ["的湿度", "ret_Number_getHumidity"],
                ["是否是空", "ret_Boolean_isEmpty"],
                ["是否是流体", "ret_Boolean_isLiquid"],
                ["设置附加值", "proc_void_setData.Number_arg1_附加值为"],
                ["设置块ID", "proc_void_setTypeId.Number_arg1_为"]
            ],
            function (block) {
                this.sourceBlock_.updateShape_(block)
            }
        );
        this.appendDummyInput().appendField("").appendField(dropDownSource, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("块的相关函数 块 块状态 的亮度水平 的来自天空的亮度 的来自附近块的亮度 的温度 的湿度 是否是空 是否是流体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_smart_all_id'] = {
    init: function () {
        this.appendDummyInput("ALLMATERIAL").appendField("全部块ID");
        var text = new Blockly.FieldTextInput("默认文本", function (word) {
            this.sourceBlock_.updateDropdown_(word)
        });
        this.appendDummyInput().appendField("匹配关键字").appendField(text, "KEYWORD");
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("输入关键字找到需要的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E7%89%A9%E5%93%81")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("key_word", this.getFieldValue("KEYWORD"));
        a.setAttribute("option", this.getFieldValue("item"));
        return a
    }, domToMutation: function (a) {
        this.updateDropdown_(a.getAttribute("key_word"));
        if (this.getInput("ALLMATERIAL")) {
            this.setFieldValue(a.getAttribute("option"), "item")
        }
    }, updateDropdown_: function (b) {
        var h = [["空气", "air"], ["石头", "stone"], ["草方块", "grass"], ["泥土", "dirt"], ["圆石", "cobblestone"], ["橡树", "oak"], ["云杉", "spruce"], ["桦树", "birch"], ["丛林树", "jungle"], ["橡树树苗", "sapling.oak"], ["云杉树苗", "sapling.spruce"], ["桦树树苗", "sapling.birch"], ["丛林树树苗", "sapling.jungle"], ["基岩", "bedrock"], ["流水", "water"], ["死水", "water_still"], ["流动岩浆", "lava"], ["静止岩浆", "lava_still"], ["沙子", "sand"], ["沙砾", "gravel"], ["金矿石", "gold_ore"], ["铁矿石", "iron_ore"], ["碳矿石", "coal_ore"], ["木头", "wood"], ["树叶", "leaves"], ["海绵", "sponge"], ["玻璃", "glass"], ["青金石矿石", "lapis_lazuli_ore"], ["青金石块", "lapis_lazuli_block"], ["发射器", "dispenser"], ["沙石", "sandstone"], ["音符盒", "note"], ["床", "bed"], ["充能铁轨", "powered_rail"], ["探测铁轨", "detector_rail"], ["沾粘活塞", "sticky_piston"], ["蜘蛛网", "cobweb"], ["高草", "grass_tall"], ["枯死的灌木", "dead_bush"], ["活塞", "piston"], ["活塞头", "piston_head"], ["白羊毛", "wool.white"], ["橙羊毛", "wool.orange"], ["品红羊毛", "wool.magenta"], ["淡蓝羊毛", "wool.lightblue"], ["黄羊毛", "wool.yellow"], ["黄绿羊毛", "wool.lime"], ["粉红羊毛", "wool.pink"], ["灰羊毛", "wool.gray"], ["淡灰羊毛", "wool.lightgray"], ["青色羊毛", "wool.cyan"], ["紫羊毛", "wool.purple"], ["蓝羊毛", "wool.blue"], ["棕羊毛", "wool.brown"], ["绿羊毛", "wool.green"], ["红羊毛", "wool.red"], ["黑羊毛", "wool.black"], ["羊毛", "wool"], ["36透明", "piston_extended"], ["蒲公英", "dandelion"], ["黄花", "flower_yellow"], ["玫瑰", "rose"], ["红花", "flower_red"], ["棕色蘑菇", "mushroom_brown"], ["红色蘑菇", "mushroom_red"], ["黄金块", "gold"], ["铁块", "iron"], ["双石台阶", "double_slab.stone"], ["双沙石台阶", "double_slab.sandstone"], ["石质双木台阶", "double_slab.wooden"], ["双圆石台阶", "double_slab.cobblestone"], ["双砖块台阶", "double_slab.brick"], ["双石砖台阶", "double_slab.stonebrick"], ["双地狱砖台阶", "double_slab.netherbrick"], ["双石英台阶", "double_slab.quartz"], ["平滑双石台阶", "double_slab.smooth_stone"], ["平滑双沙石台阶", "double_slab.smooth_sandstone"], ["双石英台阶 (底部)", "double_slab.tile_quartz"], ["双石台阶", "double_slab"], ["沙石台阶", "slab.sandstone"], ["石质木台阶", "slab.wooden"], ["圆石台阶", "slab.cobblestone"], ["砖块台阶", "slab.brick"], ["石砖台阶", "slab.stonebrick"], ["地狱砖台阶", "slab.netherbrick"], ["石英台阶", "slab.quartz"], ["上半石台阶", "slab.upper.stone"], ["雪台阶", "slab.snow"], ["石台阶", "slab.stone"], ["橡木台阶", "slab.oak"], ["云杉台阶", "slab.spruce"], ["桦木台阶", "slab.birch"], ["丛林台阶", "slab.jungle"], ["台阶", "slab"],  ["书架", "bookshelf"], ["苔石", "moss_stone"], ["黑曜石", "obsidian"], ["火把", "torch"], ["火", "fire"], ["刷怪箱", "monster_spawner"], ["橡树", "stairs.oak"], ["圆石", "stairs.cobblestone"], ["砖", "stairs.brick"], ["石头", "stairs.stone"], ["下界", "stairs.nether"], ["砂石", "stairs.sandstone"], ["云杉", "stairs.spruce"], ["桦树", "stairs.birch"], ["密林", "stairs.jungle"], ["石英", "stairs.quartz"], ["楼梯", "stairs"], ["箱子", "chest"], ["红石粉", "redstone_wire"], ["钻石矿", "diamond_ore"], ["钻石块", "diamond"], ["工作台", "crafting_table"], ["小麦种子", "wheat_seeds"], ["耕地", "farmland"], ["熔炉", "furnace"], ["燃烧的熔炉", "furnace_burning"], ["告示板", "sign_post"], ["木门", "door_wood"], ["梯子", "ladder"], ["普通铁轨", "rail"], ["告示牌", "sign"], ["拉杆", "lever"], ["石制压力板", "pressure_plate_stone"], ["铁门", "door_iron"], ["木制压力板", "pressure_plate_wood"], ["红石矿石", "redstone_ore"], ["发光的红石矿石", "redstone_ore_glowing"], ["红石火把", "torch_redstone"], ["激活的红石火把", "torch_redstone_active"], ["石制按钮", "stone_button"], ["冰", "ice"], ["雪块", "snow"], ["仙人掌", "cactus"], ["粘土", "clay"], ["甜甘蔗", "sugar_cane"], ["唱片机", "jukebox"], ["云杉木", "fence.spruce"], ["白桦木栅栏", "fence.birch"], ["丛林木栅栏", "fence.jungle"], ["深色橡木栅栏", "fence.oak"], ["金合欢木栅栏", "fence.acacia"], ["栅栏", "fence"], ["南瓜", "pumpkin"], ["虚空架", "netherrack"], ["灵魂沙", "soulsand"], ["萤石", "glowstone"], ["下界传送门", "netherportal"], ["南瓜灯", "jackolantern"], ["蛋糕", "cake"], ["红石中继器", "redstone_repeater"], ["激活的红石中继器", "redeston_repeater_active"], ["白玻璃", "stained_glass.white"], ["橙玻璃", "stained_glass.orange"], ["品红玻璃", "stained_glass.magenta"], ["淡蓝玻璃", "stained_glass.lightblue"], ["黄玻璃", "stained_glass.yellow"], ["黄绿玻璃", "stained_glass.lime"], ["粉红玻璃", "stained_glass.pink"], ["灰玻璃", "stained_glass.gray"], ["淡灰玻璃", "stained_glass.lightgray"], ["青色玻璃", "stained_glass.cyan"], ["紫玻璃", "stained_glass.purple"], ["蓝玻璃", "stained_glass.blue"], ["棕玻璃", "stained_glass.brown"], ["绿玻璃", "stained_glass.green"], ["红玻璃", "stained_glass.red"], ["黑玻璃", "stained_glass.black"], ["活板门", "trapdoor"], ["怪物蛋", "monster_egg"], ["石砖", "brick.stone"], ["苔藓砖", "brick.mossy"], ["cracked的砖", "brick.cracked"], ["chiseled的砖", "brick.chiseled"], ["红砖", "brick.red"], ["棕色巨型蘑菇", "mushroom_brown_huge"], ["红色巨型蘑菇", "mushroom_red_huge"], ["铁栏杆", "iron_bars"], ["玻璃板", "glass_pane"], ["西瓜 ", "melon"], ["南瓜种子", "pumpkin_stem"], ["西瓜种子", "melon_stem"], ["藤蔓", "vines"], ["栅栏门", "fence_gate"], ["菌丝", "mycelium"], ["睡莲", "lily_pad"], ["地狱砖块", "nether"], ["地狱砖栅栏", "nether_fence"], ["地狱疣", "netherwart"], ["附魔台", "table_enchantment"], ["酿造台", "brewing_stand"], ["炼药锅", "cauldron"], ["末地传送门", "endportal"], ["末地传送门门架", "endportal_frame"], ["末地石", "endstone"], ["龙蛋", "dragon_egg"], ["红石灯", "redstone_lamp"], ["红石灯激活", "redstone_lamp_active"], ["可可果", "cocoa"], ["绿宝石矿石", "emerald_ore"], ["末影箱", "enderchest"], ["绊线钩", "tripwire_hook"], ["线", "tripwire"], ["绿宝石", "emerald"], ["命令方块", "command"], ["信标", "beacon"], ["圆石墙", "cobblestone_wall"], ["花盆", "flowerpot"], ["胡萝卜", "carrots"], ["马铃薯", "potatoes"], ["木按钮", "button_wood"], ["生物头颅", "skull"], ["怪物头", "mobhead"], ["铁砧", "anvil"], ["箱子", "chest_trapped"], ["测重压力板 (轻质)", "pressure_plate_weighted_light"], ["测重压力板 (重质)", "pressure_plate_weighted_heavy"], ["红石比较器", "redstone_comparator"], ["红石比较器激活", "redstone_comparator_active"], ["阳光传感器", "daylight_sensor"], ["红石块", "redstone"], ["下界石英矿石", "netherquartzore"], ["漏斗", "hopper"], ["石英块", "quartz"], ["錾制石英块", "quartz_chiseled"], ["竖纹石英块（纵向）", "quartz_pillar_vertical"], ["竖纹石英块（南北方向", "quartz_pillar_horizontal"], ["竖纹石英块（东西方向）", "quartz_pillar_cap"], ["激活铁轨", "rail_activator"], ["投掷器", "dropper"], ["白粘土", "stained_clay.white"], ["橙粘土", "stained_clay.orange"], ["品红粘土", "stained_clay.magenta"], ["淡蓝粘土", "stained_clay.lightblue"], ["黄粘土", "stained_clay.yellow"], ["黄绿粘土", "stained_clay.lime"], ["粉红粘土", "stained_clay.pink"], ["灰粘土", "stained_clay.gray"], ["淡灰粘土", "stained_clay.lightgray"], ["青色粘土", "stained_clay.cyan"], ["紫粘土", "stained_clay.purple"], ["蓝粘土", "stained_clay.blue"], ["棕粘土", "stained_clay.brown"], ["绿粘土", "stained_clay.green"], ["红粘土", "stained_clay.red"], ["黑粘土", "stained_clay.black"], ["白玻璃板", "stained_glass_pane.white"], ["橙玻璃板", "stained_glass_pane.orange"], ["品红玻璃板", "stained_glass_pane.magenta"], ["淡蓝玻璃板", "stained_glass_pane.lightblue"], ["黄玻璃板", "stained_glass_pane.yellow"], ["黄绿玻璃板", "stained_glass_pane.lime"], ["粉红玻璃板", "stained_glass_pane.pink"], ["灰玻璃板", "stained_glass_pane.gray"], ["淡灰玻璃板", "stained_glass_pane.lightgray"], ["青色玻璃板", "stained_glass_pane.cyan"], ["紫玻璃板", "stained_glass_pane.purple"], ["蓝玻璃板", "stained_glass_pane.blue"], ["棕玻璃板", "stained_glass_pane.brown"], ["绿玻璃板", "stained_glass_pane.green"], ["红玻璃板", "stained_glass_pane.red"], ["黑玻璃板", "stained_glass_pane.black"], ["史莱姆", "slime"], ["屏障", "barrier"], ["铁质活动板门", "trapdoor_iron"], ["海晶石", "prismarine"], ["海晶石砖", "prismarine_brick"], ["暗海晶石", "prismarine_dark"], ["海晶灯", "sealantern"], ["干草块", "hay"], ["白地毯", "carpet.white"], ["橙地毯", "carpet.orange"], ["品红地毯", "carpet.magenta"], ["淡蓝地毯", "carpet.lightblue"], ["黄地毯", "carpet.yellow"], ["黄绿地毯", "carpet.lime"], ["粉红地毯", "carpet.pink"], ["灰地毯", "carpet.gray"], ["淡灰地毯", "carpet.lightgray"], ["青色地毯", "carpet.cyan"], ["紫地毯", "carpet.purple"], ["蓝地毯", "carpet.blue"], ["棕地毯", "carpet.brown"], ["绿地毯", "carpet.green"], ["红地毯", "carpet.red"], ["黑地毯", "carpet.black"], ["硬化粘土", "hardened_clay"], ["炭块", "coal_block"], ["浮冰", "packed_ice"], ["巨大花", "double_plant"], ["向日葵", "sunflower"], ["罂粟", "flower.rose"], ["红花", "flower.red"], ["兰花", "flower.blueorchid"], ["绒球葱", "flower.allium"], ["茜草花", "flower.azurebluet"], ["红色郁金香", "flower.redtulip"], ["橙色郁金香", "flower.orangetulip"], ["白色郁金香", "flower.whitetulip"], ["粉红色郁金香", "flower.pinktulip"], ["法兰西菊", "flower.oxeyedaisy"], ["向日葵", "flower.sunflower"], ["欧丁香", "flower.lilac"], ["草丛", "flower.tallgrass"], ["大型蕨", "flower.fern"], ["玫瑰丛", "flower.rosebush"], ["牡丹", "flower.peony"], ["黄花", "flower.yellow"], ["蒲公英", "flower.dandelion"], ["骨粉", "bonemeal"], ["旗帜（站立）", "banner.standing"], ["旗帜（靠墙）", "banner.wallmounted"], ["发酵蛛眼", "daylight_sensor_inverted"], ["云杉栅栏门", "gate.spruce"], ["白桦栅栏门", "gate.birch"], ["丛林栅栏门", "gate.jungle"], ["深色橡木栅栏门", "gate.oak"], ["金合欢栅栏门", "gate.acacia"]];
        var g = [];
        for (var index in h) {
            var d = h[index];
            if ((d[0]).indexOf(b) != (-1)) {
                g.push(d)
            }
        }
        g.push(["", "null"]);
        var f = new Blockly.FieldDropdown(g);
        var e = this.getFieldValue("item");
        if( this.getInput("ALLMATERIAL").containsField("item")) {
          this.getInput("ALLMATERIAL").removeField("item");
        }
        this.getInput("ALLMATERIAL").appendField(f, "item");
        var c = false;
        for (var a in g) {
            var d = g[a];
            if (d[1] == e) {
                c = true;
                break
            }
        }
        if (c && e != "null") {
            this.setFieldValue(e, "item")
        }
    }

};

Blockly.Blocks['blocks_rail'] = {
    init: function () {
        this.appendDummyInput().appendField("铁轨").appendField(new Blockly.FieldDropdown([["充能铁轨", "powered_rail"], ["探测铁轨", "detector_rail"], ["普通铁轨", "rail"], ["激活铁轨", "rail_activator"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("各种铁轨");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%93%81%E8%BD%A8")
    }
};

Blockly.Blocks['blocks_mnature'] = {
    init: function () {
        this.appendDummyInput().appendField("自然").appendField(new Blockly.FieldDropdown([["空气", "air"], ["火", "fire"], ["石头", "stone"], ["泥土", "dirt"], ["流水", "water"], ["死水", "water_still"], ["流动岩浆", "lava"], ["静止岩浆", "lava_still"], ["基岩", "bedrock"], ["沙子", "sand"], ["沙砾", "gravel"], ["沙石", "sandstone"], ["冰", "ice"], ["雪块", "snow"], ["粘土", "clay"], ["硬化粘土", "hardened_clay"], ["浮冰", "packed_ice"], ["染色粘土白", "stained_clay.white"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("主世界自然生成的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_flower'] = {
    init: function () {
        this.appendDummyInput().appendField("花").appendField(new Blockly.FieldDropdown([["罂粟", "flower.rose"], ["兰花", "flower.blueorchid"], ["绒球葱", "flower.allium"], ["茜草花", "flower.azurebluet"], ["红色郁金香", "flower.redtulip"], ["橙色郁金香", "flower.orangetulip"], ["白色郁金香", "flower.whitetulip"], ["粉红色郁金香", "flower.pinktulip"], ["法兰西菊", "flower.oxeyedaisy"], ["向日葵", "flower.sunflower"], ["欧丁香", "flower.lilac"], ["双草丛", "flower.tallgrass"], ["大型蕨", "flower.fern"], ["玫瑰丛", "flower.rosebush"], ["牡丹", "flower.peony"], ["黄花", "flower.yellow"], ["蒲公英", "flower.dandelion"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("花");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8A%B1")
    }
};

Blockly.Blocks['blocks_structure'] = {
    init: function () {
        this.appendDummyInput().appendField("建筑").appendField(new Blockly.FieldDropdown([["木头", "wood"], ["海绵", "sponge"], ["火把", "torch"], ["告示板", "sign_post"], ["告示牌", "sign"], ["栅栏门", "fence_gate"], ["玻璃", "glass"], ["蜘蛛网", "cobweb"], ["羊毛", "wool.white"],  ["钻石块", "diamond"], ["黄金块", "gold"], ["铁块", "iron"], ["炭块", "coal_block"], ["红石块", "redstone"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("主世界建筑");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_mnaturez'] = {
    init: function () {
        this.appendDummyInput().appendField("植物").appendField(new Blockly.FieldDropdown([["草方块", "grass"], ["橡树", "oak"], ["桦树", "birch"], ["丛林树", "jungle"], ["橡树树苗", "sapling.oak"], ["云杉树苗", "sapling.spruce"], ["桦树树苗", "sapling.birch"], ["丛林树树苗", "sapling.jungle"], ["橡树", "stairs.oak"],["桦树", "stairs.birch"],["树叶", "leaves"], ["草丛", "flower.tallgrass"], ["枯死的灌木", "dead_bush"], ["蒲公英", "flower_yellow"], ["玫瑰", "flower_red"], ["棕色蘑菇", "mushroom_brown"], ["红色蘑菇", "mushroom_red"], ["仙人掌", "cactus"], ["南瓜", "pumpkin"], ["藤蔓", "vines"], ["菌丝", "mycelium"], ["睡莲", "lily_pad"], ["巨大花", "double_plant"], ["可可果", "cocoa"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("自然植物");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_item'] = {
    init: function () {
        this.appendDummyInput().appendField("物品块").appendField(new Blockly.FieldDropdown([["告示牌(站立)", "sign_post"], ["告示牌", "sign"], ["旗帜", "banner.standing"], ["信标", "beacon"], ["酿造台", "brewing_stand"], ["箱子", "chest_trapped"], ["命令方块", "command"], ["附魔台", "table_enchantment"], ["发射器", "dispenser"], ["投掷器", "dropper"], ["花盆", "flowerpot"], ["熔炉", "furnace"], ["燃烧的熔炉", "furnace_burning"], ["漏斗", "hopper"], ["唱片机", "jukebox"], ["音符盒", "note"], ["生物头颅", "skull"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("物品块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_stairs'] = {
    init: function () {
        this.appendDummyInput().appendField("楼梯").appendField(new Blockly.FieldDropdown([["橡树", "stairs.oak"], ["圆石", "stairs.cobblestone"], ["砖", "stairs.brick"], ["石头", "stairs.stone"], ["下界", "stairs.nether"], ["砂石", "stairs.sandstone"], ["云杉", "stairs.spruce"], ["桦树", "stairs.birch"], ["密林", "stairs.jungle"], ["石英", "stairs.quartz"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("各种楼梯");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_ore'] = {
    init: function () {
        this.appendDummyInput().appendField("矿石").appendField(new Blockly.FieldDropdown([["金矿石", "gold_ore"], ["铁矿石", "iron_ore"], ["煤矿石", "coal_ore"], ["钻石矿石", "diamond_ore"], ["红石矿石", "redstone_ore"], ["绿宝石矿石", "emerald_ore"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("各种矿石");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_nether'] = {
    init: function () {
        this.appendDummyInput().appendField("下界").appendField(new Blockly.FieldDropdown([["下界传送门", "netherportal"], ["刷怪箱", "monster_spawner"], ["灵魂沙", "soulsand"], ["地狱砖块", "nether"], ["萤石", "glowstone"], ["黑曜石", "obsidian"], ["地狱砖栅栏", "nether_fence"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("下界");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['blocks_glasses'] = {
    init: function () {
        this.appendDummyInput().appendField("染色玻璃").appendField(new Blockly.FieldDropdown([["白", "stained_glass.white"], ["橙", "stained_glass.orange"], ["品红", "stained_glass.magenta"], ["淡蓝", "stained_glass.lightblue"], ["黄", "stained_glass.yellow"], ["黄绿", "stained_glass.lime"], ["粉红", "stained_glass.pink"], ["灰", "stained_glass.gray"], ["淡灰", "stained_glass.lightgray"], ["青色", "stained_glass.cyan"], ["紫", "stained_glass.purple"], ["蓝", "stained_glass.blue"], ["棕", "stained_glass.brown"], ["绿", "stained_glass.green"], ["红", "stained_glass.red"], ["黑", "stained_glass.black"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("染色玻璃");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['stained_glass_pane'] = {
    init: function () {
        this.appendDummyInput().appendField("染色玻璃板").appendField(new Blockly.FieldDropdown([["白", "stained_glass_pane.white"], ["橙", "stained_glass_pane.orange"], ["品红", "stained_glass_pane.magenta"], ["淡蓝", "stained_glass_pane.lightblue"], ["黄", "stained_glass_pane.yellow"], ["黄绿", "stained_glass_pane.lime"], ["粉红", "stained_glass_pane.pink"], ["灰", "stained_glass_pane.gray"], ["淡灰", "stained_glass_pane.lightgray"], ["青色", "stained_glass_pane.cyan"], ["紫", "stained_glass_pane.purple"], ["蓝", "stained_glass_pane.blue"], ["棕", "stained_glass_pane.brown"], ["绿", "stained_glass_pane.green"], ["红", "stained_glass_pane.red"], ["黑", "stained_glass_pane.black"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("染色玻璃板");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['stained_clay'] = {
    init: function () {
        this.appendDummyInput().appendField("染色粘土").appendField(new Blockly.FieldDropdown([["白", "stained_clay.white"], ["橙", "stained_clay.orange"], ["品红", "stained_clay.magenta"], ["淡蓝", "stained_clay.lightblue"], ["黄", "stained_clay.yellow"], ["黄绿", "stained_clay.lime"], ["粉红", "stained_clay.pink"], ["灰", "stained_clay.gray"], ["淡灰", "stained_clay.lightgray"], ["青色", "stained_clay.cyan"], ["紫", "stained_clay.purple"], ["蓝", "stained_clay.blue"], ["棕", "stained_clay.brown"], ["绿", "stained_clay.green"], ["红", "stained_clay.red"], ["黑", "stained_clay.black"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("染色黏土");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['stained_wool'] = {
    init: function () {
        this.appendDummyInput().appendField("羊毛").appendField(new Blockly.FieldDropdown([["白", "wool.white"], ["橙", "wool.orange"], ["品红", "wool.magenta"], ["淡蓝", "wool.lightblue"], ["黄", "wool.yellow"], ["黄绿", "wool.lime"], ["粉红", "wool.pink"], ["灰", "wool.gray"], ["淡灰", "wool.lightgray"], ["青色", "wool.cyan"], ["紫", "wool.purple"], ["蓝", "wool.blue"], ["棕", "wool.brown"], ["绿", "wool.green"], ["红", "wool.red"], ["黑", "wool.black"]]), "name");
       /* this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("羊毛");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['carpet'] = {
    init: function () {
        this.appendDummyInput().appendField("地毯").appendField(new Blockly.FieldDropdown([["白", "carpet.white"], ["橙", "carpet.orange"], ["品红", "carpet.magenta"], ["淡蓝", "carpet.lightblue"], ["黄", "carpet.yellow"], ["黄绿", "carpet.lime"], ["粉红", "carpet.pink"], ["灰", "carpet.gray"], ["淡灰", "carpet.lightgray"], ["青色", "carpet.cyan"], ["紫", "carpet.purple"], ["蓝", "carpet.blue"], ["棕", "carpet.brown"], ["绿", "carpet.green"], ["红", "carpet.red"], ["黑", "carpet.black"]]), "name");
        /*this.appendDummyInput().appendField("的ID");*/
        this.setInputsInline(true);
        this.setOutput(true, ["blocks", "Number", "String"]);
        this.setColour(330);
        this.setTooltip("地毯");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%96%B9%E5%9D%97")
    }
};

Blockly.Blocks['block_blockstate_is'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("块状态");
        this.appendDummyInput().appendField("是否为").appendField(new Blockly.FieldDropdown([["告示牌", "Sign"], ["命令方块", "CommandBlock"], ["箱子", "Chest"], ["熔炉", "Furnace"], ["信标", "Beacon"], ["发射器", "Dispenser"], ["投掷器", "Dropper"], ["唱片机", "Jukebox"], ["音符盒", "NoteBlock"], ["旗帜", "Banner"]]), "classtype");
        this.setOutput(true, "Boolean");
        this.setColour(330);
        this.setTooltip("判断块状态的类型，返回布尔型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['block_sign_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("告示牌（块状态）");
        var a = new Blockly.FieldDropdown([["的一行文字", "ret_String_getLine.Number_arg1_行数为(从0开始)"], ["所有的文字列表", "ret_Array_getLines"], ["设置文字", "proc_void_setLine.Number_arg1_行数.String_arg2_文字"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("告示牌的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 2;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_chest_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("箱子（块状态）");
        var a = new Blockly.FieldDropdown([["的物品栏", "ret_inventory_getBlockInventory"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("箱子（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_commandblock_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("命令方块（块状态）");
        var a = new Blockly.FieldDropdown([["得到命令", "ret_String_getCommand"], ["得到名称", "ret_String_getName"], ["设置命令", "proc_void_setCommand.String_arg1_命令为"], ["设置名称", "proc_void_setName.String_arg1_名称为"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("命令方块（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_furnace_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("熔炉（块状态）");
        var a = new Blockly.FieldDropdown([["的燃烧时间", "ret_Number_getBurnTime"], ["的烹饪时间", "ret_Number_getCookTime"], ["的物品栏", "ret_inventory_getInventory"], ["设置燃烧时间", "proc_void_setBurnTime.Number_arg1_时间为"], ["设置烹饪时间", "proc_void_setCookTime.Number_arg1_时间为"], ["的燃料物品堆", "ret_itemstack_inventorygetFuel"], ["的结果物品堆", "ret_itemstack_inventorygetResult"], ["的烧炼物品堆", "ret_itemstack_inventorygetSmelting"], ["设置料物品堆", "proc_void_inventorysetFuel.itemstack_arg1_物品堆为"], ["设置结果物品堆", "proc_void_inventorysetResult.itemstack_arg1_物品堆为"], ["设置烧炼物品堆", "proc_void_inventorysetSmelting.itemstack_arg1_物品堆为"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("熔炉（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_jukebox_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("唱片机（块状态）");
        var a = new Blockly.FieldDropdown([["播放/停止", "proc_void_eject"], ["设置唱片", "proc_void_setPlaying.Material_arg1_唱片材质"], ["当前播放的唱片材质", "ret_Material_getPlaying"], ["是否正在播放", "ret_Boolean_isPlaying"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("唱片机（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_dropper_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("投掷器（块状态）");
        var a = new Blockly.FieldDropdown([["掉落", "proc_void_drop"], ["的物品栏", "ret_inventory_getInventory"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("投掷器（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 0;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_dispenser_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("发射器（块状态）");
        var a = new Blockly.FieldDropdown([["发射", "proc_void_dispense"], ["的物品栏", "ret_inventory_getInventory"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("发射器（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 0;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
            //this.removeInput("arg" + c)
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['block_beacon_method'] = {
    init: function () {
        this.appendValueInput("blockstate").setCheck("blockstate").appendField("信标（块状态）");
        var a = new Blockly.FieldDropdown([["设置主药水", "proc_void_setPrimaryEffect.potion_arg1_药水类型为"], ["设置次药水", "proc_void_setSecondaryEffect.potion_arg1_药水类型为"], ["的物品栏", "ret_inventory_getInventory"], ["范围内的活物列表", "ret_Array_getEntitiesInRange"], ["更新", "proc_void_update"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("信标（块状态）的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['event_helper'] = {
    init: function () {
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.appendValueInput("eventType").setCheck("eventType").appendField("添加事件监听器 监听");
        this.appendStatementInput("statement").appendField("发生时执行");
        this.setColour(210);
        this.setTooltip("当某项事件发生后进行处理");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['event_player'] = {
    init: function () {
        this.appendDummyInput().appendField("玩家").appendField(new Blockly.FieldDropdown([["移动", "playerMove"], ["的物品破碎（例如：铲子）", "playerItemBreak"], ["扔鸡蛋", "playerEggThrow"], ["触发飞行", "playerToggleFlight"], ["用右键点击实体", "playerInteractEntity"], ["与事物交互", "playerInteract"], ["加入", "playerJoin"], ["级别变化", "playerLevelChange"], ["消费物品(食物、药水、牛奶)", "playerItemConsume"], ["被传送", "playerTeleport"], ["上床", "playerBedEnter"], ["下床", "playerBedLeave"], ["交谈", "playerChat"], ["剪切活物（例如羊毛）", "playerShearEntity"], ["丢弃物品", "playerDropItem"], ["倒空捅", "playerBucketEmpty"], ["盛满捅", "playerBucketFill"], ["改变手里的物品", "playerItemHeld"], ["获得成就", "playerAchievementAwarded"], ["潜行", "playerToggleSneak"], ["经验值改变", "playerExpChange"], ["捡起物品", "playerPickupItem"], ["钓鱼", "playerFish"], ["重生", "playerRespawn"], ["速度改变", "playerVelocity"], ["退出", "playerQuit"], ["登录", "playerLogin"], ["触发奔跑", "playerToggleSprint"], ["执行命令", "playerCommandPreprocess"], ["游戏模式改变", "playerGameModeChange"], ["死亡", "playerDeath"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("玩家相关的事件");
        this.setHelpUrl("minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_player_player'] = {
    init: function () {
        this.appendDummyInput().appendField("触发事件的玩家");
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(210);
        this.setTooltip("只能用在事件模块内部");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        //check whether it was match type check.
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().type) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_PLAYER_WARNING);
        }
    }, EVENT_TYPES: ["event_player"]
};

Blockly.Blocks['event_getmessagebyjoin'] = {
    init: function () {
        this.appendDummyInput().appendField("用户加入消息");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("用户加入消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_JOIN_WARNING);
        }
    }, EVENT_TYPES: ["playerJoin"]
};

Blockly.Blocks['event_setmessage_join'] = {
    init: function () {
        this.appendValueInput("message").setCheck("String").appendField("设置加入消息");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置加入消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_JOIN_WARNING);
        }
    }, EVENT_TYPES: ["playerJoin"]
};

Blockly.Blocks['event_getmessagebyquit'] = {
    init: function () {
        this.appendDummyInput().appendField("用户退出消息");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("用户退出消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_QUIT_WARNING);
        }
    }, EVENT_TYPES: ["playerQuit"]
};

Blockly.Blocks['event_setmessage_quit'] = {
    init: function () {
        this.appendValueInput("message").setCheck("String").appendField("设置退出消息");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置退出消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_QUIT_WARNING);
        }
    }, EVENT_TYPES: ["playerQuit"]
};

Blockly.Blocks['event_move_from'] = {
    init: function () {
        this.appendDummyInput().appendField("“移动事件”起始位置");
        this.setOutput(true, "location");
        this.setColour(210);
        this.setTooltip("“移动事件”起始位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_MOVE_WARNING);
        }
    }, EVENT_TYPES: ["playerMove"]
};

Blockly.Blocks['event_move_to'] = {
    init: function () {
        this.appendDummyInput().appendField("“移动事件”终止位置");
        this.setOutput(true, "location");
        this.setColour(210);
        this.setTooltip("“移动事件”终止位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_MOVE_WARNING);
        }
    }, EVENT_TYPES: ["playerMove"]
};

Blockly.Blocks['event_getachievement'] = {
    init: function () {
        this.appendDummyInput().appendField("获得的成就");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("获得成就事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_ACHIEVEMENT_WARNING);
        }
    }, EVENT_TYPES: ["playerAchievementAwarded"]
};

Blockly.Blocks['event_inventory_itemdrop_itemstack'] = {
    init: function () {
        this.appendDummyInput().appendField("丢弃的物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("丢弃的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_DROPITEM_WARNING);
        }
    }, EVENT_TYPES: ["playerDropItem"]
};

Blockly.Blocks['event_player_itemheld_newslot'] = {
    init: function () {
        this.appendDummyInput().appendField("新的槽位");
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("新的槽位");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_ITEMHELD_WARNING);
        }
    }, EVENT_TYPES: ["playerItemHeld"]
};

Blockly.Blocks['event_player_interactentity_entity'] = {
    init: function () {
        this.appendDummyInput().appendField("右键点击的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("右键点击的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACTENTITY_WARNING);
        }
    }, EVENT_TYPES: ["playerInteractEntity"]
};

Blockly.Blocks['event_player_flight_isflying'] = {
    init: function () {
        this.appendDummyInput().appendField("是否在飞行");
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("触发事件的玩家是否在飞行");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_TOGGLEFLIGHT_WARNING);
        }
    }, EVENT_TYPES: ["playerToggleFlight"]
};

Blockly.Blocks['event_player_pickup_item'] = {
    init: function () {
        this.appendDummyInput().appendField("捡起的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("捡起的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_PICKUPITEM_WARNING);
        }
    }, EVENT_TYPES: ["playerPickupItem"]
};

Blockly.Blocks['event_player_pickup_getremaining'] = {
    init: function () {
        this.appendDummyInput().appendField("地上剩余的数量");
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("地上剩余的数量");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_PICKUPITEM_WARNING);
        }
    }, EVENT_TYPES: ["playerPickupItem"]
};

Blockly.Blocks['event_player_itemconsume_setitem'] = {
    init: function () {
        this.appendValueInput("item").setCheck("itemstack").appendField("设置消费的物品堆");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置消费的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(c.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_ITEMCONSUME_WARNING);
        }
    }, EVENT_TYPES: ["playerItemConsume"]
};

Blockly.Blocks['event_player_death_method'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["得到死亡广播", "ret_String_getDeathMessage"], ["得到死亡玩家", "ret_entity_getEntity"], ["是否不掉落", "ret_Boolean_getKeepInventory"], ["是否保持玩家经验值", "ret_Boolean_getKeepLevel"], ["得到重生时玩家的经验值", "ret_Number_getNewExp"], ["得到重生时玩家的等级", "ret_Number_getNewLevel"], ["得到重生时玩家的所有经验值", "ret_Number_getNewTotalExp"], ["设置死亡广播", "proc_void_setDeathMessage.String_arg1_"], ["设置是否不掉落", "proc_void_setKeepInventory.Boolean_arg1_"], ["设置是否保持玩家经验值", "proc_void_setKeepLevel.Boolean_arg1_"], ["设置重生时玩家的经验值", "proc_void_setNewExp.Number_arg1_"], ["设置重生时玩家的等级", "proc_void_setNewLevel.Number_arg1_"], ["设置重生时玩家的所有经验值", "proc_void_setNewTotalExp.Number_arg1_"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("玩家死亡事件相关信息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a;
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a);
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
          if( this.getInput("arg" + c) ) {
            this.removeInput("arg" + c);
          }
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

Blockly.Blocks['event_helper_return'] = {
    init: function () {
        this.appendValueInput("eventType").setCheck("eventType").appendField("添加事件监听器 监听");
        this.appendStatementInput("statement").appendField("发生时执行");
        this.setInputsInline(true);
        this.setOutput(true, "eventListener");
        this.setColour(210);
        this.setTooltip("当某项事件发生后进行处理,并且返回这个事件监听");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_listener_unregister'] = {
    init: function () {
        this.appendValueInput("eventType").setCheck("eventListener").appendField("取消事件监听");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("取消单个的事件监听");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_clearEvents'] = {
    init: function () {
        this.appendDummyInput().appendField("清除所有事件监听");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("清除所有事件监听");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/");
    }
};

Blockly.Blocks['event_iscancelled'] = {
    init: function () {
        this.appendDummyInput().appendField("事件是否已经被取消");
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("事件是否已经被其他事件监听程序取消");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function () {
        var match = false;
        var outer = this;
        do {
            if (outer.type == "event_helper" || outer.type == "event_helper_priority" || outer.type == "event_helper_return") {
                match = true;
                break;
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_WARNING);
        }
    }
};

Blockly.Blocks['event_cancelled'] = {
    init: function () {
        this.appendDummyInput().appendField("取消事件");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("取消事件.");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function () {
        var match = false;
        var outer = this;
        do {
            if (outer.type == "event_helper" || outer.type == "event_helper_priority" || outer.type == "event_helper_return") {
                match = true;
                break
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_WARNING);
        }
    }
};

Blockly.Blocks['itemsDropByEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("丢弃的物品堆实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("玩家丢弃物品事件 附加-丢弃的物品堆实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['itemsBrokenInEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中破碎的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("玩家手中物品破碎事件——事件中的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_chat_get'] = {
    init: function () {
        this.appendDummyInput().appendField("").appendField(new Blockly.FieldDropdown([["聊天消息", "getMessage"], ["消息格式", "getFormat"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("得到聊天消息或消息格式");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_CHAT_WARNING);
        }
    }, EVENT_TYPES: ["playerChat"]
};

Blockly.Blocks['event_chat_set'] = {
    init: function () {
        this.appendDummyInput().appendField("设置").appendField(new Blockly.FieldDropdown([["聊天消息", "setMessage"], ["消息格式", "setFormat"]]), "method");
        this.appendValueInput("text").setCheck("String").appendField("");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置聊天消息或消息格式");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_CHAT_WARNING);
        }
    }, EVENT_TYPES: ["playerChat"]
};

Blockly.Blocks['event_helper_priority'] = {
    init: function () {
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.appendValueInput("eventType").setCheck("eventType").appendField("监听事件");
        this.appendDummyInput().appendField("优先级").appendField(new Blockly.FieldDropdown([["普通", "NORMAL"], ["高", "HIGH"], ["低", "LOW"]]), "priority");
        this.appendStatementInput("statement").appendField("执行");
        this.setInputsInline(true);
        this.setColour(210);
        this.setTooltip("当某项事件发生后进行处理");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['event_getmessagebycmd'] = {
    init: function () {
        this.appendDummyInput().appendField("命令消息");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("获得命令消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_RUNCMD_WARNING);
        }
    }, EVENT_TYPES: ["playerCommandPreprocess"]
};

Blockly.Blocks['event_setmessage_cmd'] = {
    init: function () {
        this.appendValueInput("message").setCheck("String").appendField("设置命令消息");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置命令消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_RUNCMD_WARNING);
        }
    }, EVENT_TYPES: ["playerCommandPreprocess"]
};

Blockly.Blocks['event_playerinteractevent_getaction'] = {
    init: function () {
        this.appendDummyInput().appendField("得到用户动作");
        this.setOutput(true, "action");
        this.setColour(210);
        this.setTooltip("玩家交互事件中的用户动作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACT_WARNING);
        }
    }, EVENT_TYPES: ["playerInteract"]
};

Blockly.Blocks['event_action'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["左键击打空气", "LEFT_CLICK_AIR"], ["左键击打块", "LEFT_CLICK_BLOCK"], ["右键击打空气", "RIGHT_CLICK_AIR"], ["右键击打块", "RIGHT_CLICK_BLOCK"], ["身体(踩踏板之类)", "PHYSICAL"]]), "actionName");
        this.setOutput(true, "action");
        this.setColour(210);
        this.setTooltip("玩家交互动作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACT_WARNING);
        }
    }, EVENT_TYPES: ["playerInteract"]
};

Blockly.Blocks['event_playerinteractevent_if'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["是否 有块参与事件", "hasBlock"], ["是否 有物品参与事件", "hasItem"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var block = this;
        do {
            if (block.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(block.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            block = block.getSurroundParent();
        } while (block);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACT_WARNING);
        }
    }, EVENT_TYPES: ["playerInteract"]
};

Blockly.Blocks['event_playerinteractevent_getclickedblock'] = {
    init: function () {
        this.appendDummyInput().appendField("得到用户点击的块");
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("玩家交互事件中的用户点击的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACT_WARNING);
        }
    }, EVENT_TYPES: ["playerInteract"]
};

Blockly.Blocks['getBlockFaceInEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("得到点击的方块面");
        this.setOutput(true, "BlockFace");
        this.setColour(210);
        this.setTooltip("交互事件中获取方块面");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['enumInBlockFace'] = {
    init: function () {
        this.appendDummyInput().appendField("方块面").appendField(new Blockly.FieldDropdown([["下", "DOWN"], ["东", "EAST"], ["东方东北", "EAST_NORTH_EAST"], ["东方东南", "EAST_SOUTH_EAST"], ["北", "NORTH"], ["东北", "NORTH_EAST "], ["北方东北", "NORTH_NORTH_EAST "], ["北方西北", "NORTH_NORTH_WEST"], ["西北", "NORTH_WEST"], ["自身", "SELF"], ["南", "SOUTH"], ["东南", "SOUTH_EAST"], ["南方东南", "SOUTH_SOUTH_EAST"], ["南方西南", "SOUTH_SOUTH_WEST"], ["西南", "SOUTH_WEST"], ["上", "UP"], ["西", "WEST"], ["西方西北", "WEST_NORTH_WEST"], ["西方西南", "WEST_SOUTH_WEST"]]), "NAME");
        this.setOutput(true, "BlockFace");
        this.setColour(330);
        this.setTooltip("获取方块面的某一块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_playerinteractevent_getitem'] = {
    init: function () {
        this.appendDummyInput().appendField("得到手里的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("玩家交互事件中的用户得到手里的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_INTERACT_WARNING);
        }
    }, EVENT_TYPES: ["playerInteract"]
};

Blockly.Blocks['event_block'] = {
    init: function () {
        this.appendDummyInput().appendField("块").appendField(new Blockly.FieldDropdown([["被打破", "blockBreak"], ["生长（小麦、甘蔗等）", "blockGrow"], ["生成（例如：降雪生成雪块）", "blockForm"], ["被损坏", "blockDamage"], ["蔓延（例如火灾、蘑菇）", "blockSpread"], ["爆炸", "blockExplode"], ["退去（例如融雪）", "blockFade"], ["被放置", "blockPlace"], ["被点燃", "blockIgnite"], ["被烧掉", "blockBurn"], ["块更替", "blockFromTo"], ["红石变化", "blockRedstone"], ["活塞推出", "blockPistonExtend"], ["活塞缩回", "blockPistonRetract"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("块相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_block_block'] = {
    init: function () {
        this.appendDummyInput().appendField("“块事件”中的块");
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("只能用在事件模块内部");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().type) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_BLOCK_BLOCK_WARNING);
        }
    }, EVENT_TYPES: ["event_block"]
};

Blockly.Blocks['event_block_player'] = {
    init: function () {
        this.appendDummyInput().appendField("“块事件”中的玩家");
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(210);
        this.setTooltip("“块事件”中的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_BLOCK_PLAYER_WARNING);
        }
    }, EVENT_TYPES: ["blockBreak", "blockDamage", "blockPlace", "blockIgnite"]
};

Blockly.Blocks['event_entity'] = {
    init: function () {
        this.appendDummyInput().appendField("实体").appendField(new Blockly.FieldDropdown([["被实体伤害", "entityDamageByEntity"], ["被块伤害", "entityDamageByBlock"], ["实体死亡", "entityDeath"], ["追踪目标", "entityTarget"], ["燃烧", "entityCombust"], ["被驯服", "entityTame"], ["物品生成", "itemSpawn"], ["物品被清除", "itemDespawn"], ["出生", "entitySpawn"], ["射箭", "entityShootBow"], ["苦力怕被强化", "creeperPower"], ["爆炸", "entityExplode"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("实体相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_evententity'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("事件中的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().type) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_ENTITY_WARNING);
        }
    }, EVENT_TYPES: ["event_entity"]
};

Blockly.Blocks['event_damager'] = {
    init: function () {
        this.appendDummyInput().appendField("施加伤害的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("发起伤害的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DAMAGE_WARNING);
        }
    }, EVENT_TYPES: ["entityDamageByEntity"]
};

Blockly.Blocks['event_damage_getdamage'] = {
    init: function () {
        this.appendDummyInput().appendField("").appendField(new Blockly.FieldDropdown([["伤害值", "getDamage"], ["最终伤害值", "getFinalDamage"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("得到伤害值，返回数字类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DAMAGE_WARNING);
        }
    }, EVENT_TYPES: ["entityDamageByEntity", "entityDamageByBlock"]
};

Blockly.Blocks['event_damage_setdamage'] = {
    init: function () {
        this.appendValueInput("damage").setCheck("Number").appendField("设置伤害值为");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置伤害值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DAMAGE_WARNING);
        }
    }, EVENT_TYPES: ["entityDamageByEntity", "entityDamageByBlock"]
};

Blockly.Blocks['event_getdamagecause'] = {
    init: function () {
        this.appendDummyInput().appendField("得到伤害原因");
        this.setOutput(true, "damagecause");
        this.setColour(210);
        this.setTooltip("伤害原因");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DAMAGE_WARNING);
        }
    }, EVENT_TYPES: ["entityDamageByEntity", "entityDamageByBlock"]
};

Blockly.Blocks['event_damagecause'] = {
    init: function () {
        this.appendDummyInput().appendField("伤害原因").appendField(new Blockly.FieldDropdown([["接触（如仙人掌）[伤害值:1]", "CONTACT"], ["实体攻击", "ENTITY_ATTACK"], ["抛射物", "PROJECTILE"], ["闷死（被放置的块）[伤害值:1]", "SUFFOCATION"], ["掉落（超过3块的高度）[伤害值:跌落高度-3]", "FALL"], ["火[伤害值:1]", "FIRE"], ["燃烧[伤害值:1]", "FIRE_TICK"], ["融化[伤害值:1]", "MELTING"], ["岩浆[伤害值:4]", "LAVA"], ["溺水[伤害值:2]", "DROWNING"], ["块爆炸", "BLOCK_EXPLOSION"], ["实体爆炸（Creeper爆炸）", "ENTITY_EXPLOSION"], ["空虚[伤害值:4]", "VOID"], ["雷电[伤害值:5]", "LIGHTNING"], ["自杀（/kill）[伤害值:1000]", "SUICIDE"], ["饥饿[伤害值:1]", "STARVATION"], ["活塞[伤害值:1]", "POISON"], ["魔法", "MAGIC"], ["凋零", "WITHER"], ["掉落的块", "FALLING_BLOCK"], ["荆棘附魔[伤害值:1-4]", "THORNS"], ["自定义", "CUSTOM"]]), "reason");
        this.setInputsInline(true);
        this.setOutput(true, "damagecause");
        this.setColour(210);
        this.setTooltip("伤害原因");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DAMAGE_WARNING);
        }
    }, EVENT_TYPES: ["entityDamageByEntity", "entityDamageByBlock"]
};

Blockly.Blocks['getDamagerInEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("造成实体伤害的块");
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("获取造成实体伤害的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_entity_death_getdrops'] = {
    init: function () {
        this.appendDummyInput().appendField("死亡后掉落的物品堆列表");
        this.setOutput(true, "Array");
        this.setColour(210);
        this.setTooltip("实体相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DEATH_WARNING);
        }
    }, EVENT_TYPES: ["entityDeath", "playerDeath"]
};

Blockly.Blocks['entity_liveentity_killer'] = {
    init: function () {
        this.appendValueInput("LivingEntity").setCheck(["entity", "LivingEntity"]).appendField("杀死");
        this.appendDummyInput().appendField("的玩家");
        this.setOutput(true, "player");
        this.setColour(175);
        this.setTooltip("杀死或者活物的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_entity_death_droppedexp'] = {
    init: function () {
        this.appendDummyInput().appendField("死亡实体掉落的经验值");
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("死亡实体掉落的经验值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_DEATH_WARNING);
        }
    }, EVENT_TYPES: ["entityDeath", "playerDeath"]
};

Blockly.Blocks['event_entity_death_setexp'] = {
    init: function () {
        this.appendValueInput("droppedexp").setCheck("Number").appendField("设置死亡实体掉落的经验值");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置死亡实体掉落的经验值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_ENTITYTARGET);
        }
    }, EVENT_TYPES: ["entityDeath", "playerDeath"]
};

Blockly.Blocks['event_bow_getbow'] = {
    init: function () {
        this.appendDummyInput().appendField("用来射箭的弓(物品堆)");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("用来射箭的弓，返回的类型是物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_BOW_WARNING);
        }
    }, EVENT_TYPES: ["entityShootBow"]
};

Blockly.Blocks['event_bow_getprojectile'] = {
    init: function () {
        this.appendDummyInput().appendField("射出的箭实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("射出的箭实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_BOW_WARNING);
        }
    }, EVENT_TYPES: ["entityShootBow"]
};


Blockly.Blocks['event_bow_setprojectile'] = {
    init: function () {
        this.appendValueInput("entity").setCheck("entity").appendField("设置射出的实体");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置射出的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_BOW_WARNING);
        }
    }, EVENT_TYPES: ["entityShootBow"]
};

Blockly.Blocks['event_entitytarget_gettarget'] = {
    init: function () {
        this.appendDummyInput().appendField("被追踪的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("被追踪的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_ENTITYTARGET);
        }
    }, EVENT_TYPES: ["entityTarget"]
};

Blockly.Blocks['event_entitytarget_getreason'] = {
    init: function () {
        this.appendDummyInput().appendField("追踪的原因");
        this.setInputsInline(true);
        this.setOutput(true, "targetreason");
        this.setColour(210);
        this.setTooltip("追踪的原因");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_ENTITYTARGET);
        }
    }, EVENT_TYPES: ["entityTarget"]
};

Blockly.Blocks['event_targetreason'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["距离最近的玩家", "CLOSEST_PLAYER"], ["距离最近的实体", "CLOSEST_ENTITY"], ["目标攻击其他实体", "TARGET_ATTACKED_ENTITY"], ["目标追踪猪人僵尸", "PIG_ZOMBIE_TARGET"], ["忘记目标", "FORGOT_TARGET"], ["目标死亡", "TARGET_DIED"], ["目标攻击主人", "TARGET_ATTACKED_OWNER"], ["主人攻击目标", "OWNER_ATTACKED_TARGET"], ["随机攻击", "RANDOM_TARGET"], ["保护村民", "DEFEND_VILLAGE"], ["目标攻击附近的实体", "TARGET_ATTACKED_NEARBY_ENTITY"], ["增援目标", "REINFORCEMENT_TARGET"], ["冲撞", "COLLISION"], ["自定义", "CUSTOM"], ["未知", "UNKNOWN"]]), "reason");
        this.setInputsInline(true);
        this.setOutput(true, "targetreason");
        this.setColour(210);
        this.setTooltip("实体追踪改变的原因");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_entitytarget_settarget'] = {
    init: function () {
        this.appendValueInput("target").setCheck("entity").appendField("设置被追踪的实体");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置被追踪的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_ENTITYTARGET);
        }
    }, EVENT_TYPES: ["entityTarget"]
};

Blockly.Blocks['entityevent_potionsplash'] = {
    init: function () {
        this.appendDummyInput().appendField("药水溅落");
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("药水溅落事件监听");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};


Blockly.Blocks['event_getentity'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的实体");
        this.setOutput(true, "String");
        this.setColour(210);
        this.setTooltip("实体事件中获取实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};


Blockly.Blocks['event_getpotion'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的药水");
        this.setOutput(true, "String");
        this.setColour(210);
        this.setTooltip("实体事件中获取药水");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};


Blockly.Blocks['event_getaes'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中被药水影响的实体列表");
        this.setOutput(true, "String");
        this.setColour(210);
        this.setTooltip("药水事件中获取受药水影响的实体列");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_projectile'] = {
    init: function () {
        this.appendDummyInput().appendField("").appendField(new Blockly.FieldDropdown([["抛射物击中", "projectileHit"], ["抛射物发射", "projectileLaunch"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("抛射物相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_projectile_projectile_entity'] = {
    init: function () {
        this.appendDummyInput().appendField("抛射物").appendField(new Blockly.FieldDropdown([["射手", "getShooter"], ["本身", "self"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, ["entity", "player"]);
        this.setColour(210);
        this.setTooltip("得到抛射物的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PROJECTILE_WARNING);
        }
    }, EVENT_TYPES: ["projectileHit", "projectileLaunch"]
};

Blockly.Blocks['event_projectile_projectile'] = {
    init: function () {
        this.appendDummyInput().appendField("抛射物").appendField(new Blockly.FieldDropdown([["位置", "getLocation"], ["类型", "getType"], ["射手", "getShooter"], ["本身", "self"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, ["location", "entityType", "entity"]);
        this.setColour(210);
        this.setTooltip("得到抛射物的位置或类型信息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
    }
};

Blockly.Blocks['event_projectile_projectile_type'] = {
    init: function () {
        this.appendDummyInput().appendField("抛射物").appendField(new Blockly.FieldDropdown([["类型", "getType"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, ["entityType"]);
        this.setColour(210);
        this.setTooltip("得到抛射物的类型信息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PROJECTILE_WARNING);
        }
    }, EVENT_TYPES: ["projectileHit", "projectileLaunch"]
};

Blockly.Blocks['event_projectile_projectile_loc'] = {
    init: function () {
        this.appendDummyInput().appendField("抛射物").appendField(new Blockly.FieldDropdown([["位置", "getLocation"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, ["location"]);
        this.setColour(210);
        this.setTooltip("得到抛射物的位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PROJECTILE_WARNING);
        }
    }, EVENT_TYPES: ["projectileHit", "projectileLaunch"]
};

Blockly.Blocks['event_inventory'] = {
    init: function () {
        this.appendDummyInput().appendField("物品栏").appendField(new Blockly.FieldDropdown([["点击", "inventoryClick"], ["打开", "inventoryOpen"], ["关闭", "inventoryClose"], ["拖拽", "inventoryDrag"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("物品栏相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_inventory_getwhoclicked'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的玩家");
        this.setInputsInline(false);
        this.setOutput(true, ["player", "HumanEntity"]);
        this.setColour(210);
        this.setTooltip("点击的物品栏的人");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "inventoryDrag", "craftItem"]
};

Blockly.Blocks['event_inventory_getclickedinventory'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的物品栏");
        this.setInputsInline(false);
        this.setOutput(true, "inventory");
        this.setColour(210);
        this.setTooltip("点击的物品栏");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_click'] = {
    init: function () {
        this.appendDummyInput().appendField("点击").appendField(new Blockly.FieldDropdown([["是否左键点击", "isLeftClick"], ["是否右键点击", "isRightClick"], ["按住shift点击", "isShiftClick"]]), "type");
        this.setInputsInline(false);
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("物品栏点击事件的点击类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_getcurrentitem'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("点击的槽位索引");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_getslot'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的原始槽位索引");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("点击的原始槽位索引");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_getnorawslot'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的槽位索引");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("点击的槽位索引");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_CLICK_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_click_setItem'] = {
    init: function () {
        this.appendValueInput("itemstack").setCheck("itemstack").appendField("设置点击槽位上的物品堆");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置射出的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENTITY_BOW_WARNING);
        }
    }, EVENT_TYPES: ["inventoryClick", "craftItem"]
};

Blockly.Blocks['event_inventory_getinventory'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的物品栏");
        this.setInputsInline(false);
        this.setOutput(true, "inventory");
        this.setColour(210);
        this.setTooltip("事件中的物品栏");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().type) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_INVENTORY_WARNING);
        }
    }, EVENT_TYPES: ["event_inventory", "event_craftitem"]
};

Blockly.Blocks['event_inventory_getplayer'] = {
    init: function () {
        this.appendDummyInput().appendField("物品栏事件中的玩家");
        this.setInputsInline(false);
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(210);
        this.setTooltip("物品栏事件中的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_PLAYER_WARNING);
        }
    }, EVENT_TYPES: ["inventoryOpen", "inventoryClose"]
};

Blockly.Blocks['event_inventory_getcursor'] = {
    init: function () {
        this.appendDummyInput().appendField("拖拽后当前物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("拖拽后的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_DRAG_WARNING);
        }
    }, EVENT_TYPES: ["inventoryDrag"]
};

Blockly.Blocks['event_inventory_getoldcursor'] = {
    init: function () {
        this.appendDummyInput().appendField("拖拽后旧的物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("拖拽后旧的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_INVENTORY_DRAG_WARNING);
        }
    }, EVENT_TYPES: ["inventoryDrag"]
};

Blockly.Blocks['whether_dragevent_equal'] = {
    init: function () {
        this.appendDummyInput().appendField("拖动的类型是").appendField(new Blockly.FieldDropdown([["EVEN", "EVEN"], ["SINGLE", "SINGLE"]]), "OPTION1");
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("判断拖动事件是否是");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['event_enchant'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["附魔成功", "enchantItem"], ["将物品放入附魔台", "prepareItemEnchant"]]), "ench_event");
        this.setInputsInline(false);
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("附魔相关事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92/")
    }
};

Blockly.Blocks['event_enchant_block'] = {
    init: function () {
        this.appendDummyInput().appendField("附魔台");
        this.setInputsInline(false);
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("附魔台");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92/");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("ench_event")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENCHANT_WARNING);
        }
    }, EVENT_TYPES: ["prepareItemEnchant", "enchantItem"]
};

Blockly.Blocks['event_enchanter'] = {
    init: function () {
        this.appendDummyInput().appendField("附魔的玩家");
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(210);
        this.setTooltip("附魔的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92/");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("ench_event")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENCHANT_WARNING);
        }
    }, EVENT_TYPES: ["prepareItemEnchant", "enchantItem"]
};

Blockly.Blocks['event_enchant_item'] = {
    init: function () {
        this.appendDummyInput().appendField("被附魔的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("被附魔的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92/");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(c.inputList[0].connection.targetBlock().getFieldValue("ench_event")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_ENCHANT_WARNING);
        }
    }, EVENT_TYPES: ["prepareItemEnchant", "enchantItem"]
};

Blockly.Blocks['event_furnace'] = {
    init: function () {
        this.appendDummyInput().appendField("熔炉").appendField(new Blockly.FieldDropdown([["烧制成功", "furnaceSmelt"], ["燃料燃烧", "furnaceBurn"], ["物品被取出", "furnaceExtract"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("熔炉相关的事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_furnace_block'] = {
    init: function () {
        this.appendDummyInput().appendField("熔炉方块");
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("熔炉相关的事件中的熔炉方块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().type) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_FURNACE_BLOCK_WARNING);
        }
    }, EVENT_TYPES: ["event_furnace"]
};

Blockly.Blocks['event_furnacesmelt_getresult'] = {
    init: function () {
        this.appendDummyInput().appendField("烧制成的物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("烧制成的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_FURNACE_SMELT_WARNING);
        }
    }, EVENT_TYPES: ["furnaceSmelt"]
};

Blockly.Blocks['event_furnacesmelt_getsource'] = {
    init: function () {
        this.appendDummyInput().appendField("被烧制的物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("被烧制的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_FURNACE_SMELT_WARNING);
        }
    }, EVENT_TYPES: ["furnaceSmelt"]
};

Blockly.Blocks['event_furnacesmelt_setresult'] = {
    init: function () {
        this.appendValueInput("itemstack").setCheck("itemstack").appendField("设置烧制成的物品堆");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("设置烧制成的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break;
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_FURNACE_SMELT_WARNING);
        }
    }, EVENT_TYPES: ["furnaceSmelt"]
};

Blockly.Blocks['event_craftitem'] = {
    init: function () {
        this.appendDummyInput().appendField("").appendField(new Blockly.FieldDropdown([["合成物品", "craftItem"]]), "event_type");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("玩家合成物品事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_craftitem_getresult'] = {
    init: function () {
        this.appendDummyInput().appendField("合成结果物品堆");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("合成结果物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }, onchange: function (b) {
        var match = false;
        var outer = this;
        do {
            if (outer.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(outer.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        match = true;
                        break
                    }
                } catch (b) {
                }
            }
            outer = outer.getSurroundParent();
        } while (outer);
        if (match) {
            this.setWarningText(null);
        } else {
            this.setWarningText(Blockly.Msg.EVENT_CRAFTITEM_WARNING);
        }
    }, EVENT_TYPES: ["craftItem"]
};


Blockly.Blocks['evnetTypeOfWeather'] = {
    init: function () {
        this.appendDummyInput().appendField("天气").appendField(new Blockly.FieldDropdown([["雷击", "lightningStrike"], ["打雷", "thunderChange"], ["切换", "weatherChange"]]), "NAME");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("天气事件类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getWorldInWeatherEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("事件所涉及的世界");
        this.setOutput(true, "World");
        this.setColour(210);
        this.setTooltip("天气事件事件所涉及的世界");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['eventToThunderState'] = {
    init: function () {
        this.appendDummyInput().appendField("是否在打雷");
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("天气事件_雷变化");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};


Blockly.Blocks['eventToWeatherState'] = {
    init: function () {
        this.appendDummyInput().appendField("是否在下雨/雪");
        this.setOutput(true, null);
        this.setColour(210);
        this.setTooltip("天气事件_天气变化");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['eventOfHanging'] = {
    init: function () {
        this.appendDummyInput().appendField("悬挂物").appendField(new Blockly.FieldDropdown([["被实体移除", "hangingBreakByEntity"], ["被移除", "hangingBreak"], ["被放置", "HangingPlace"]]), "NAME");
        this.setOutput(true, "eventType");
        this.setColour(210);
        this.setTooltip("悬挂物被移除事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['event_getplayer'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的玩家");
        this.setOutput(true, "String");
        this.setColour(210);
        this.setTooltip("玩家事件_获取玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};


Blockly.Blocks['event_getblock'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的方块");
        this.setOutput(true, "String");
        this.setColour(210);
        this.setTooltip("方块事件_获取方块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getCauseFromHangingEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("得到破坏原因");
        this.setOutput(true, "RemoveCause");
        this.setColour(210);
        this.setTooltip("悬挂物被实体移除事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['causeTypeOfHangingEvent'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["未知", "DEFAULT"], ["因实体", "ENTITY"], ["因爆炸", "EXPLOSION"], ["阻塞", "OBSTRUCTION"], ["破坏后面的方块", "PHYSICS"]]), "NAME");
        this.setOutput(true, "RemoveCause");
        this.setColour(210);
        this.setTooltip("悬挂物事件枚举悬挂物被破坏类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['vehicleEvents'] = {
    init: function () {
        this.appendDummyInput().appendField("载具").appendField(new Blockly.FieldDropdown([["生成", "vehicleCreate"], ["损毁", "vehicleDestroy"], ["实体乘坐", "vehicleEnter"], ["载具移动", "vehicleMove"], ["撞到方块", "vehicleBlockCollision"], ["撞到实体", "vehicleEntityCollosion"], ["受到攻击", "vehicleDamage"], ["实体离开", "vehicleExit"]]), "event");
        this.setOutput(true);
        this.setColour(210);
        this.setTooltip("载具监听系列——本体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getVehicleOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的载具");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("载具事件系列——通用——获取事件中的载具");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getBlockOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("撞到的方块");
        this.setOutput(true, "block");
        this.setColour(210);
        this.setTooltip("载具事件系列——载具撞到方块事件——撞到的方块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getAttackerOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("攻击载具的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("载具事件系列——载具被攻击事件——攻击者");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getDamageOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("伤害值");
        this.setOutput(true, "Number");
        this.setColour(210);
        this.setTooltip("载具事件系列——载具被攻击事件——获得伤害值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['setDamageOfVehicleEvent'] = {
    init: function () {
        this.appendValueInput("damage").setCheck("Number").appendField("设置伤害值");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(210);
        this.setTooltip("载具事件系列——载具被攻击事件——设置伤害值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getEntityOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("撞到的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("载具事件系列——载具撞到实体事件——撞到的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getEnteredOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中进入载具的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("载具事件系列——实体进入载具事件——进入的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['getExitedOfVehicleEvent'] = {
    init: function () {
        this.appendDummyInput().appendField("离开载具的实体");
        this.setOutput(true, "entity");
        this.setColour(210);
        this.setTooltip("载具事件系列——实体离开载具事件——离开的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com");
    }
};

Blockly.Blocks['particle_line'] = {
    init: function () {
        this.appendDummyInput().appendField("线状");
        this.appendValueInput("type").setCheck("particleType").appendField("粒子");
        this.appendValueInput("from").setCheck("location").appendField("从");
        this.appendValueInput("to").setCheck("location").appendField("到");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(285);
        this.setTooltip("粒子线状效果，从一个位置到另一个位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A2%97%E7%B2%92")
    }
};

Blockly.Blocks['particle_type'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["心跳", "HEART"], ["末影", "PORTAL"], ["爆炸", "EXPLODE"], ["巨型爆炸", "HUGE_EXPLOSION"], ["大爆炸", "LARGE_EXPLOSION"], ["烟花火花", "FIREWORKS_SPARK"], ["泡泡", "BUBBLE"], ["愤怒村民", "ANGRY_VILLAGER"], ["开心村民", "HAPPY_VILLAGER"], ["菌丝", "TOWN_AURA"], ["暴击", "CRIT"], ["神奇暴击", "MAGIC_CRIT"], ["mob魔力", "MOB_SPELL"], ["魔力", "SPELL"], ["瞬间魔力", "INSTANT_SPELL"], ["音符", "NOTE"], ["女巫", "WITCH_MAGIC"], ["文字", "ENCHANTMENT_TABLE"], ["火焰", "FLAME"], ["岩浆", "LAVA"], ["足迹", "FOOTSTEP"], ["水花", "SPLASH"], ["燃烧", "LARGE_SMOKE"], ["云", "CLOUD"], ["红石尘土", "RED_DUST"], ["雪球", "SNOWBALL_POOF"], ["落水", "DRIP_WATER"], ["落岩浆", "DRIP_LAVA"], ["雪铲起", "SNOW_SHOVEL"], ["史莱姆", "SLIME"]]), "type");
        this.setOutput(true, "particleType");
        this.setColour(285);
        this.setTooltip("各种粒子效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A2%97%E7%B2%92")
    }
};

Blockly.Blocks['particle_point'] = {
    init: function () {
        this.appendDummyInput().appendField("点状");
        this.appendValueInput("type").setCheck("particleType").appendField("粒子");
        this.appendValueInput("from").setCheck("location").appendField("在");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(285);
        this.setTooltip("粒子点状效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A2%97%E7%B2%92")
    }
};

Blockly.Blocks['particle_sphere'] = {
    init: function () {
        this.appendDummyInput().appendField("球状");
        this.appendValueInput("type").setCheck("particleType").appendField("粒子");
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("radius").setCheck("Number").appendField("半径");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(285);
        this.setTooltip("粒子球状效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A2%97%E7%B2%92")
    }
};

Blockly.Blocks['music_play'] = {
    init: function () {
        this.appendDummyInput().appendField("播放").appendField(new Blockly.FieldDropdown([["正常节奏", "500"], ["快节奏", "700"], ["慢节奏", "300"]]), "tempo");
        this.appendValueInput("player").setCheck("player").setAlign(Blockly.ALIGN_CENTRE).appendField("玩家");
        this.itemCount_ = 2;
        this.updateShape_();
        this.setMutator(new Blockly.Mutator(["text_create_join_item"]));
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("items", this.itemCount_);
        return a
    }, domToMutation: function (a) {
        this.itemCount_ = parseInt(a.getAttribute("items"), 10);
        this.updateShape_()
    }, decompose: function (d) {
        var b = Blockly.Block.obtain(d, "text_create_join_container");
        b.initSvg();
        var c = b.getInput("STACK").connection;
        for (var e = 0; e < this.itemCount_; e++) {
            var a = Blockly.Block.obtain(d, "text_create_join_item");
            a.initSvg();
            c.connect(a.previousConnection);
            c = a.nextConnection
        }
        return b
    }, compose: function (b) {
        var a = b.getInputTargetBlock("STACK");
        var d = [];
        while (a) {
            d.push(a.valueConnection_);
            a = a.nextConnection && a.nextConnection.targetBlock()
        }
        this.itemCount_ = d.length;
        this.updateShape_();
        for (var c = 0; c < this.itemCount_; c++) {
            if (d[c]) {
                this.getInput("ADD" + c).connection.connect(d[c])
            }
        }
    }, saveConnections: function (b) {
        var a = b.getInputTargetBlock("STACK");
        var d = 0;
        while (a) {
            var c = this.getInput("ADD" + d);
            a.valueConnection_ = c && c.connection.targetConnection;
            d++;
            a = a.nextConnection && a.nextConnection.targetBlock()
        }
    }, updateShape_: function () {
        if (this.getInput("EMPTY")) {
            this.removeInput("EMPTY")
        } else {
            var b = 0;
            while (this.getInput("ADD" + b)) {
                this.removeInput("ADD" + b);
                b++
            }
        }
        if (this.itemCount_ == 0) {
            this.appendDummyInput("EMPTY").appendField(this.newQuote_(true)).appendField(this.newQuote_(false))
        } else {
            for (var b = 0; b < this.itemCount_; b++) {
                var a = this.appendValueInput("ADD" + b);
                if (b == 0) {
                    a.appendField("曲")
                }
            }
        }
    }, newQuote_: Blockly.Blocks.text.newQuote_
};
Blockly.Blocks['music_tones'] = {
    init: function () {
        this.appendDummyInput().appendField("音调").appendField(new Blockly.FieldDropdown([["Low F#", "lFs"], ["G", "G"], ["G#", "Gs"], ["A", "A"], ["A#", "As"], ["B", "B"], ["C", "C"], ["C#", "Cs"], ["D", "D"], ["D#", "Ds"], ["E", "E"], ["F", "F"], ["F#", "Fs"], ["High G", "hG"], ["High G#", "hGs"], ["High A", "hA"], ["High A#", "hAs"], ["High B", "hB"], ["High C", "hC"], ["High C#", "hCs"], ["High D", "hD"], ["High D#", "hDs"], ["High E", "hE"], ["High F", "hF"], ["High F#", "hFs"]]), "tone");
        this.setInputsInline(false);
        this.setOutput(true, "tone");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['music_rest'] = {
    init: function () {
        this.appendDummyInput().appendField("休止");
        this.setInputsInline(false);
        this.setOutput(true, "tone");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['music_instrument'] = {
    init: function () {
        this.appendValueInput("tone").setCheck("tone").appendField("乐器").appendField(new Blockly.FieldDropdown([["低音鼓", "bass_drum"], ["军鼓", "snare_drum"], ["贝斯", "bass_guitar"], ["钢琴", "piano"], ["鼓棒", "sticks"]]), "instrument");
        this.setInputsInline(false);
        this.setOutput(true, "tone");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['music_tonal'] = {
    init: function () {
        this.appendValueInput("tone").setCheck("tone").appendField("调音").appendField(new Blockly.FieldDropdown([["平滑", "flatten"], ["尖锐", "sharpen"]]), "methods");
        this.setInputsInline(false);
        this.setOutput(true, "tone");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_villager'] = {
    init: function () {
        this.appendDummyInput().appendField("村民").appendField(new Blockly.FieldDropdown([["死亡", "DEATH"], ["被击打", "HURT"], ["拒绝交易", "NO"], ["同意交易", "YES"]]), "villager_action");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_horses'] = {
    init: function () {
        this.appendDummyInput().appendField("马").appendField(new Blockly.FieldDropdown([["马发怒", "ANGRY"], ["马装备马铠", "ARMOR"], ["马呼吸", "BREATHE"], ["马死亡", "DEATH"], ["马疾驰", "GALLOP"], ["马被击打", "HURT"], ["马跳跃", "JUMP"], ["马落地", "LAND"], ["马装备马鞍", "SADDLE"], ["马行走声", "STEP"], ["马行走于木头", "STEP_WOOD"]]), "horses_type_and_action");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_fireworks'] = {
    init: function () {
        this.appendDummyInput().appendField("烟花").appendField(new Blockly.FieldDropdown([["烟花爆炸", "FIREWORK_BLAST"], ["烟花爆炸（远）", "FIREWORK_BLAST_FAR"], ["大型烟花爆炸", "FIREWORK_LARGE_BLAST"], ["大型烟花爆炸（远）", "FIREWORK_LARGE_BLAST_FAR"], ["烟花闪烁", "FIREWORK_TWINKLE"], ["烟花闪烁（远）", "FIREWORK_TWINKLE_FAR"], ["烟花发射", "FIREWORK_LAUNCH"], ["烟花击中实体", "FIREWORK_SHOOT"]]), "fireworks_types");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_blocks'] = {
    init: function () {
        this.appendDummyInput().appendField("打破").appendField(new Blockly.FieldDropdown([["玻璃", "BLOCK_GRASS_BREAK"], ["沙砾", "BLOCK_GRAVEL_BREAK"], ["沙子", "BLOCK_SAND_BREAK"], ["雪块", "BLOCK_SNOW_BREAK"], ["石头", "BLOCK_STONE_BREAK"], ["木头", "BLOCK_WOOD_BREAK"]]), "block_types");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_not_hostile_mobs'] = {
    init: function () {
        this.appendDummyInput().appendField("非敌对生物").appendField(new Blockly.FieldDropdown([["蝙蝠死亡", "BAT_DEATH"], ["蝙蝠受到伤害", "BAT_HURT"], ["蝙蝠转圈", "BAT_LOOP"], ["蝙蝠飞起", "BAT_TAKEOFF"], ["豹猫“嘶~”", "CAT_HISS"], ["豹猫被击打", "CAT_HURT"], ["豹猫“呼噜~”", "CAT_PURR"], ["豹猫“呜~”", "CAT_PURREOW"], ["鸡受到伤害", "CHICKEN_HURT"], ["鸡下蛋", "CHICKEN_EGG"], ["鸡行走", "CHICKEN_STEP"], ["牛受到伤害", "COW_HURT"], ["牛行走", "COW_STEP"], ["铁傀儡死亡", "IRONGOLEM_DEATH"], ["铁傀儡被击打", "IRONGOLEM_HURT"], ["铁傀儡攻击", "IRONGOLEM_ATTACK"], ["铁傀儡行走", "IRONGOLEM_STEP"], ["猪死亡", "PIG_DEATH"], ["猪行走", "PIG_STEP"], ["羊剪毛", "SHEEP_SHEAR"], ["羊行走", "SHEEP_STEP"], ["狼“嚎！”", "WOLF_HOWL"], ["狼死亡", "WOLF_DEATH"], ["狼咆哮", "WOLF_GROWL"], ["狼受到伤害", "WOLF_HURT"], ["狼气喘", "WOLF_PANT"], ["狼哆嗦", "WOLF_SHAKE"], ["狼行走", "WOLF_STEP"], ["狼哀鸣", "WOLF_WHINE"]]), "mobs");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_hostile_mobs'] = {
    init: function () {
        this.appendDummyInput().appendField("敌对生物").appendField(new Blockly.FieldDropdown([["烈焰人死亡", "BLAZE_DEATH"], ["烈焰人被击打", "BLAZE_HURT"], ["苦力受伤", "CREEPER_HURT"], ["苦力死亡", "CREEPER_DEATH"],/* ["末影龙死亡", "ENDERDRAGON_DEATH"], ["末影龙咆哮", "ENDERDRAGON_GROWL"], ["末影龙被击打", "ENDERDRAGON_HURT"], ["末影龙振翅", "ENDERDRAGON_FLAP"], */["末影人死亡", "ENDERMEN_DEATH"], ["末影人被击打", "ENDERMEN_HURT"], ["末影人瞬间移动", "ENDERMEN_TELEPORT"], ["末影人尖叫", "ENDERMEN_SCREAM"], ["末影人凝视", "ENDERMEN_STARE"], ["恶魂尖叫", "GHAST_SCREAM"], ["恶魂死亡", "GHAST_DEATH"], ["岩浆史莱姆移动声", "MAGMACUBE_SQUISH"],  ["岩浆史莱姆跳跃", "MAGMACUBE_JUMP"], ["蠹虫被击打", "SILVERFISH_HURT"], ["蠹虫死亡", "SILVERFISH_DEATH"],["蠹虫行走", "SILVERFISH_STEP"],["小白死亡", "SKELETON_DEATH"], ["小白受到伤害", "SKELETON_HURT"], ["小白行走", "SKELETON_STEP"], ["史莱姆进攻", "SLIME_ATTACK"], ["史莱姆移动声", "SLIME_SQUISH"],["蜘蛛死亡", "SPIDER_DEATH"], ["蜘蛛行走", "SPIDER_STEP"], ["凋零死亡", "WITHER_DEATH"], ["凋零受到伤害", "WITHER_HURT"],["凋零发射", "WITHER_SHOOT"], ["凋零诞生", "WITHER_SPAWN"], ["僵尸击打铁门", "ZOMBIE_ATTACK_IRON_DOOR"], ["僵尸击打木门", "ZOMBIE_ATTACK_DOOR_WOOD"], ["僵尸打破木门", "ZOMBIE_BREAK_DOOR_WOOD"],["僵尸死亡", "ZOMBIE_DEATH"], ["僵尸受到伤害", "ZOMBIE_HURT"], ["僵尸被感染", "ZOMBIE_INFECT"],["僵尸行走", "ZOMBIE_STEP"], ["僵尸猪人发怒", "ZOMBIE_PIG_ANGRY"], ["僵尸猪人死亡", "ZOMBIE_PIG_DEATH"], ["僵尸猪人受到伤害", "ZOMBIE_PIG_HURT"]]), "mobs");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_environment'] = {
    init: function () {
        this.appendDummyInput().appendField("环境").appendField(new Blockly.FieldDropdown([["刷怪笼环境音", "AMBIENT_CAVE"], ["雨声", "WEATHER_RAIN"], ["雷声", "ENTITY_LIGHTNING_THUNDER"], ["铁砧被打破", "BLOCK_ANVIL_BREAK"], ["铁砧落地", "BLOCK_ANVIL_LAND"], ["使用铁砧", "BLOCK_ANVIL_USE"], ["箭矢击中目标", "ENTITY_ARROW_HIT"], ["打饱嗝", "ENTITY_PLAYER_BURP"], ["关闭箱子", "BLOCK_CHEST_CLOSE"], ["打开箱子", "BLOCK_CHEST_OPEN"], ["关门", "BLOCK_WOODEN_DOOR_CLOSE"], ["开门", "BLOCK_WOODEN_DOOR_OPEN"], ["饮水", "ENTITY_GENERIC_DRINK"], ["进食", "ENTITY_GENERIC_EAT"], ["爆炸", "ENTITY_GENERIC_EXPLODE"], ["重落地声", "ENTITY_GENERIC_BIG_FALL"], ["轻落地声", "ENTITY_GENERIC_SMALL_FALL"], ["火焰燃烧", "ENTITY_GENERIC_BURN"], ["点火", "ENTITY_GENERIC_EXTINGUISH_FIRE"], ["打碎玻璃", "BLOCK_GLASS_BREAK"], ["道具损坏", "ENTITY_ITEM_BREAK"], ["拾起道具", "ENTITY_ITEM_PICKUP"], ["岩浆环境音", "BLOCK_LAVA_AMBIENT"], ["岩浆冒泡声", "BLOCK_LAVA_POP"], ["升级", "ENTITY_PLAYER_LEVELUP"], ["矿车行驶声", "ENTITY_MINECART_RIDING"], ["坐在矿车里时矿车声", "ENTITY_MINECART_INSIDE"], ["贝斯", "BLOCK_NOTE_BASS"], ["低音鼓", "BLOCK_NOTE_BASEDRUM"],["钢琴（明亮）", "BLOCK_NOTE_PLING"], ["拾起经验球", "ENTITY_EXPERIENCE_ORB_PICKUP"], ["活塞伸出", "BLOCK_PISTON_EXTEND"], ["活塞收回", "BLOCK_PISTON_CONTRACT"], ["传送门环境音", "BLOCK_PORTAL_AMBIENT"], ["传送门传送中", "BLOCK_PORTAL_TRAVEL"], ["传送门生成", "BLOCK_PORTAL_TRIGGER"], ["箭矢射出", "ENTITY_ARROW_SHOOT"], ["水花溅起", "ENTITY_GENERIC_SPLASH"], ["行走于泥土", "BLOCK_GRASS_STEP"], ["行走于沙砾", "BLOCK_GRAVEL_STEP"], ["行走于楼梯", "BLOCK_LADDER_STEP"], ["行走于沙子", "BLOCK_SAND_STEP"], ["行走于雪块", "BLOCK_SNOW_STEP"], ["行走于石头", "BLOCK_STONE_STEP"], ["行走于木头", "BLOCK_WOOD_STEP"], ["游泳", "ENTITY_GENERIC_SWIM"], ["水环境音", "BLOCK_WATER_AMBIENT"]]), "types");
        this.setInputsInline(false);
        this.setOutput(true, "Sound");
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_player'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendDummyInput().appendField("播放");
        this.appendValueInput("location").setCheck("location").appendField("位置");
        this.appendValueInput("Sound").setCheck("Sound").appendField("声音");
        this.appendValueInput("volume").setCheck("Number").appendField("音量");
        this.appendValueInput("pitch").setCheck("Number").appendField("音高");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_world'] = {
    init: function () {
        this.appendDummyInput().appendField("世界播放");
        this.appendValueInput("location").setCheck("location").appendField("位置");
        this.appendValueInput("Sound").setCheck("Sound").appendField("声音");
        this.appendValueInput("volume").setCheck("Number").appendField("音量");
        this.appendValueInput("pitch").setCheck("Number").appendField("音高");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};
Blockly.Blocks['sounds_of_stop'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendValueInput("Sound").setCheck("Sound").appendField("停止播放声音");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(85);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")
    }
};

Blockly.Blocks['playMusicOf'] ={
    init:function(){
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendDummyInput().appendField("播放").appendField(
            new Blockly.FieldDropdown([["圣诞快乐","圣诞快乐"],["生日快乐","生日快乐"],["两只老虎","两只老虎"],["小毛驴","小毛驴"]]),"OPTION1")
            .appendField("速度").appendField(
            new Blockly.FieldDropdown([["快","1500"],["极快","1750"],["正常","1000"],["慢","750"]]),"speed");
        this.setInputsInline(true);
        this.setPreviousStatement(true,null);
        this.setNextStatement(true,null);
        this.setColour(85);
        this.setTooltip("一些曲目");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com")}};


//michael add end

//test_yan
Blockly.Blocks['players_onlinelist'] = {
    init: function () {
        this.appendDummyInput().appendField("在线玩家列表");
        this.setOutput(true, "Array");
        this.setColour(45);
        this.setTooltip("在线玩家列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};


Blockly.Blocks['players_name'] = {
    init: function () {
        this.appendValueInput("name").setCheck("String").appendField("玩家");
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(45);
        this.setTooltip("根据名字找出玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_me'] = {
    init: function () {
        this.appendDummyInput().appendField("我");
        this.setInputsInline(true);
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(45);
        this.setTooltip("代表玩家自己");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['player_isplayer'] = {
    init: function () {
        this.appendValueInput("entity").setCheck("entity");
        this.appendDummyInput().appendField("是玩家");
        this.setOutput(true, "Boolean");
        this.setColour(45);
        this.setTooltip("判断实体是否是玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};


Blockly.Blocks['players_getset'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["获得", "get"], ["设置", "set"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("player").setCheck(["player", "entity", "LivingEntity"]).appendField(a, "OPTION1");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(45);
        this.setTooltip("获取和设置玩家属性 行走速度（Number） 总经验值(等级和经验)（Number） 是否是OP 最大血量（Number） 饱食度（Number） 饥饿度（Number） 是否正在奔跑 名字 客户端时刻（Number） 当前血量（Number） 飞行速度（Number） 是否是玩家 游戏模式 血条压缩率（Number） 当前位置 等级（Number） 是否允许飞行 是否正在飞行 经验进入下一级别百分比（Number） 床生位置 是否正在睡觉 身上的药水列表 疲劳度（Number） 是否在地上 指南针目标位置 客户端与服务器时刻差（Number） 显示名 是否正在潜行")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        a.setAttribute("option2", this.getFieldValue("OPTION2"));
        return a
    }, domToMutation: function (c) {
        var b = c.getAttribute("option1");
        var a = c.getAttribute("option2");
        this.updateShape_(b);
        this.updateDatatype_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (a == "get") {
            if (this.getInput("VALUE")) {
              this.removeInput("VALUE");
            }
            if (this.getInput("OPTION3")) {
              this.removeInput("OPTION3");
            }
            this.unplug(true, true);
            var c = new Blockly.FieldDropdown([["名字", "getName_String"], ["当前位置", "getLocation_location"], ["身上的药水列表", "getActivePotionEffects_Array"], ["是否是玩家", "isPlayer_Boolean"], ["是否是OP", "isOp_Boolean"], ["是否正在飞行", "isFlying_Boolean"], ["是否正在潜行", "isSneaking_Boolean"], ["是否正在奔跑", "isSprinting_Boolean"], ["是否正在睡觉", "isSleeping_Boolean"], ["是否在地上", "isOnGround_Boolean"], ["是否允许飞行", "getAllowFlight_Boolean"], ["显示名", "getDisplayName_String"], ["床生位置", "getBedSpawnLocation_location"], ["指南针目标位置", "getCompassTarget_location"], ["游戏模式", "getGameMode_gamemode"], ["疲劳度（Number）", "getExhaustion_Number"], ["饥饿度（Number）", "getFoodLevel_Number"], ["饱食度（Number）", "getSaturation_Number"], ["最大血量（Number）", "getMaxHealth_Number"], ["当前血量（Number）", "getHealth_Number"], ["血条压缩率（Number）", "getHealthScale_Number"], ["等级（Number）", "getLevel_Number"], ["经验进入下一级别百分比（Number）", "getExp_Number"], ["总经验值(等级和经验)（Number）", "getTotalExperience_Number"], ["行走速度（Number）", "getWalkSpeed_Number"], ["飞行速度（Number）", "getFlySpeed_Number"], ["客户端时刻（Number）", "getPlayerTime_Number"], ["客户端与服务器时刻差（Number）", "getPlayerTimeOffset_Number"]], function (d) {
                this.sourceBlock_.updateDatatype_(d)
            });
            this.appendDummyInput("OPTION3").appendField("的").appendField(c, "OPTION2");
            this.setOutput(true);
            this.setPreviousStatement(false);
            this.setNextStatement(false)
        } else {
            if (a == "set") {
                if (this.getInput("OPTION3")) {
                  this.removeInput("OPTION3");
                }
                if (this.getInput("VALUE") != null) {
                    this.removeInput("VALUE")
                }
                this.unplug(true, true);
                var c = new Blockly.FieldDropdown([["显示名", "setDisplayName_String"], ["是否是OP", "setOp_Boolean"], ["是否正在飞行", "setFlying_Boolean"], ["是否正在潜行", "setSneaking_Boolean"], ["是否正在奔跑", "setSprinting_Boolean"], ["是否正在睡觉", "setSleeping_Boolean"], ["是否允许飞行", "setAllowFlight_Boolean"], ["床生位置", "setBedSpawnLocation_location"], ["指南针目标位置", "setCompassTarget_location"], ["游戏模式", "setGameMode_gamemode"], ["疲劳度（Number）", "setExhaustion_Number"], ["饥饿度（Number）", "setFoodLevel_Number"], ["饱食度（Number）", "setSaturation_Number"], ["最大血量（Number）", "setMaxHealth_Number"], ["当前血量（Number）", "setHealth_Number"], ["血条压缩率（Number）", "setHealthScale_Number"], ["等级（Number）", "setLevel_Number"], ["经验进入下一级别百分比（Number）", "setExp_Number"], ["总经验值(等级和经验)（Number）", "setTotalExperience_Number"], ["行走速度（Number）", "setWalkSpeed_Number"], ["飞行速度（Number）", "setFlySpeed"]], function (d) {
                    this.sourceBlock_.updateDatatype_(d)
                });
                this.appendDummyInput("OPTION3").appendField("的").appendField(c, "OPTION2");
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true);
                this.appendValueInput("VALUE").appendField("为")
            } else {
                alert("ERROR,DUDE!option1 == " + a)
            }
        }
        this.updateDatatype_(this.getFieldValue("OPTION2"))
    }, updateDatatype_: function (a) {
        var b = this.getFieldValue("OPTION2");
        var d = a.split("_");
        var c = d[1];
        if (this.getInput("VALUE") == null) {
            this.unplug(true, true);
            this.setOutput(true, c)
        } else {
            this.getInput("VALUE").setCheck(c)
        }
    }
};

Blockly.Blocks['player_gamemode_type'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["生存", "SURVIVAL"], ["创造", "CREATIVE"], ["冒险", "ADVENTURE"], ["旁观", "SPECTATOR"]]), "gamemode");
        this.setOutput(true, "gamemode");
        this.setColour(45);
        this.setTooltip("玩家游戏模式");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%B8%B8%E6%88%8F%E5%86%85%E5%AE%B9#.E6.B8.B8.E6.88.8F.E6.A8.A1.E5.BC.8F")
    }
};

Blockly.Blocks['players_hasachievement'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player");
        this.appendValueInput("achievement").setCheck("Achievement").appendField("是否获得成就");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(45);
        this.setTooltip("玩家是否获得成就");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_achievement'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["OPEN_INVENTORY", "OPEN_INVENTORY"], ["MINE_WOOD", "MINE_WOOD"], ["BUILD_WORKBENCH", "BUILD_WORKBENCH"], ["BUILD_PICKAXE", "BUILD_PICKAXE"], ["BUILD_FURNACE", "BUILD_FURNACE"], ["ACQUIRE_IRON", "ACQUIRE_IRON"], ["BUILD_HOE", "BUILD_HOE"], ["MAKE_BREAD", "MAKE_BREAD"], ["BAKE_CAKE", "BAKE_CAKE"], ["BUILD_BETTER_PICKAXE", "BUILD_BETTER_PICKAXE"], ["COOK_FISH", "COOK_FISH"], ["ON_A_RAIL", "ON_A_RAIL"], ["BUILD_SWORD", "BUILD_SWORD"], ["KILL_ENEMY", "KILL_ENEMY"], ["KILL_COW", "KILL_COW"], ["FLY_PIG", "FLY_PIG"], ["SNIPE_SKELETON", "SNIPE_SKELETON"], ["GET_DIAMONDS", "GET_DIAMONDS"], ["NETHER_PORTAL", "NETHER_PORTAL"], ["GHAST_RETURN", "GHAST_RETURN"], ["GET_BLAZE_ROD", "GET_BLAZE_ROD"], ["BREW_POTION", "BREW_POTION"], ["END_PORTAL", "END_PORTAL"], ["THE_END", "THE_END"], ["ENCHANTMENTS", "ENCHANTMENTS"], ["OVERKILL", "OVERKILL"], ["BOOKCASE", "BOOKCASE"], ["EXPLORE_ALL_BIOMES", "EXPLORE_ALL_BIOMES"], ["SPAWN_WITHER", "SPAWN_WITHER"], ["KILL_WITHER", "KILL_WITHER"], ["FULL_BEACON", "FULL_BEACON"], ["BREED_COW", "BREED_COW"], ["DIAMONDS_TO_YOU", "DIAMONDS_TO_YOU"], ["OVERPOWERED", "OVERPOWERED"]]), "NAME");
        this.setOutput(true, "Achievement");
        this.setColour(45);
        this.setTooltip("玩家成就");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_sendmsg'] = {
    init: function () {
        this.appendValueInput("msg").appendField("发送消息");
        this.appendValueInput("receiver").setCheck("player").appendField("给");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("在游戏里发送一条消息给某个玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['player_potioneffect_ex'] = {
    init: function () {
        this.appendValueInput("entity").setCheck(["player", "entitys", "entity", "LivingEntity"]).appendField("给予");
        this.appendDummyInput().appendField("药水效果");
        this.appendValueInput("potiontype").setCheck("potion").appendField("类型");
        this.appendValueInput("duration").setCheck("Number").appendField("持续时间(秒)");
        this.appendValueInput("amplifier").setCheck("Number").appendField("效果等级");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setInputsInline(false);
        this.setColour(45);
        this.setTooltip("为玩家或活物施加药水效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4#.E5.9F.BA.E7.A1.80.E8.8D.AF.E6.B0.B4")
    }
};

Blockly.Blocks['player_potion'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["速度", "SPEED"], ["迟缓", "SLOW"], ["挖掘加速", "FAST_DIGGING"], ["挖掘减速", "SLOW_DIGGING"], ["力量", "INCREASE_DAMAGE"], ["瞬间治疗", "HEAL"], ["瞬间伤害", "HARM"], ["跳跃提升", "JUMP"], ["反胃", "CONFUSION"], ["生命恢复", "REGENERATION"], ["抗性提升", "DAMAGE_RESISTANCE"], ["防火", "FIRE_RESISTANCE"], ["水肺", "WATER_BREATHING"], ["隐身", "INVISIBILITY"], ["失明", "BLINDNESS"], ["夜视", "NIGHT_VISION"], ["饥饿", "HUNGER"], ["虚弱", "WEAKNESS"], ["中毒", "POISON"], ["饱和", "SATURATION"], ["凋零", "WITHER"], ["生命提升", "HEALTH_BOOST"], ["伤害吸收", "ABSORPTION"]]), "type");
        this.setOutput(true, "potion");
        this.setColour(45);
        this.setTooltip("药水效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4#.E5.9F.BA.E7.A1.80.E8.8D.AF.E6.B0.B4")
    }
};

Blockly.Blocks['player_removepotioneffect'] = {
    init: function () {
        this.appendDummyInput().appendField("清除");
        this.appendValueInput("entity").setCheck(["player", "entitys", "entity", "LivingEntity"]);
        this.appendValueInput("potiontype").setCheck("potion").appendField("身上药水");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("清除活物身上的药水效果列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4#.E5.9F.BA.E7.A1.80.E8.8D.AF.E6.B0.B4")
    }
};

Blockly.Blocks['players_command'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendValueInput("command").setCheck("String").appendField("运行命令");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("玩家运行命令");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_chat'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendValueInput("command").setCheck("String").appendField("发送聊天消息");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("发送聊天消息");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['player_teleport'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").setCheck(["player", "entity", "LivingEntity"]).appendField("传送");
        this.appendValueInput("location").setCheck("location").appendField("到");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("转移玩家(活物)到某个地点");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_kick'] = {
    init: function () {
        this.appendDummyInput().appendField("踢出");
        this.appendValueInput("player").setCheck("player");
        this.appendValueInput("message").setCheck("String").appendField("说明");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("将某个用户踢出服务器");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['players_launchprojectile'] = {
    init: function () {
        this.appendValueInput("player").setCheck(["player", "entity", "LivingEntity"]);
        this.appendValueInput("item").setCheck("entityType").appendField("发射");
        this.appendValueInput("velocity").setCheck("Number").appendField("速度");
        this.appendDummyInput().appendField("倍");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(45);
        this.setTooltip("玩家发射抛射物");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
//yan


//wpstart
Blockly.Blocks['entitys_type'] = {
    init: function () {
        this.appendDummyInput().setAlign(Blockly.ALIGN_RIGHT).appendField("生物类型").appendField(new Blockly.FieldDropdown([["马", "EntityType.HORSE"],/* ["末影龙", "EntityType.ENDER_DRAGON"],*/ ["鸡", "EntityType.CHICKEN"], ["牛", "EntityType.COW"], ["豹猫", "EntityType.OCELOT"], ["猪", "EntityType.PIG"], ["羊", "EntityType.SHEEP"], ["鱿鱼", "EntityType.SQUID"], ["蝙蝠", "EntityType.BAT"], ["村民", "EntityType.VILLAGER"], ["哞菇", "EntityType.MOOSHROOM"], ["兔子", "EntityType.RABBIT"], ["僵尸猪人", "EntityType.PIG_ZOMBIE"], ["末影人", "EntityType.ENDERMAN"], ["洞穴蜘蛛", "EntityType.CAVE_SPIDER"], ["蜘蛛", "EntityType.SPIDER"], ["狼", "EntityType.WOLF"], ["雪傀儡", "EntityType.SNOWMAN"], ["铁傀儡", "EntityType.IRON_GOLEM"], ["烈焰人", "EntityType.BLAZE"], ["爬行者", "EntityType.CREEPER"], ["恶魂", "EntityType.GHAST"], ["岩浆怪", "EntityType.MAGMA_CUBE"], ["蠹虫", "EntityType.SILVERFISH"], ["骷髅", "EntityType.SKELETON"], ["末影螨", "EntityType.ENDERMITE"], ["史莱姆", "EntityType.SLIME"], ["女巫", "EntityType.WITCH"], ["僵尸", "EntityType.ZOMBIE"], ["守卫者", "EntityType.GUARDIAN"], /*["凋灵", "EntityType.WITHER"], ["凋灵头颅", "EntityType.WITHER_SKULL"],*/ ["玩家（只用于NPC）", "EntityType.PLAYER"]]), "entityType");
        this.setOutput(true, "entityType");
        this.setColour(175);
        this.setTooltip("取得各种生物的类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entity_liveentity_killer'] = {
    init: function () {
        this.appendValueInput("LivingEntity").setCheck(["entity", "LivingEntity"]).appendField("杀死");
        this.appendDummyInput().appendField("的玩家");
        this.setOutput(true, "player");
        this.setColour(175);
        this.setTooltip("杀死或者活物的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entity_getset'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["获得", "get"], ["设置", "set"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("entity").setCheck("entity").appendField(a, "OPTION1");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(175);
        this.setTooltip("获取和设置实体属性 是否没有乘客 当前位置 ID（Number） 是否死了 是否在地上 是否有效 当前乘坐的交通工具（实体） 实体类型 速度向量 是否离开了交通工具 自定义名 是否在交通工具里 下落距离（Number） 当前的乘客（实体）")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        a.setAttribute("option2", this.getFieldValue("OPTION2"));
        return a
    }, domToMutation: function (c) {
        var b = c.getAttribute("option1");
        var a = c.getAttribute("option2");
        this.updateShape_(b);
        this.updateDatatype_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (a == "get") {
            if(this.getInput("VALUE")) {
              this.removeInput("VALUE");
            }
            if(this.getInput("OPTION3")) {
              this.removeInput("OPTION3");
            }
            this.unplug(true, true);
            var c = new Blockly.FieldDropdown([["实体类型", "getType_entityType"], ["自定义名", "getCustomName_String"], ["当前位置", "getLocation_location"], ["下落距离（Number）", "getFallDistance_Number"], ["ID（Number）", "getEntityId_Number"], ["是否在地上", "isOnGround_Boolean"], ["是否死了", "isDead_Boolean"], ["是否有效", "isValid_Boolean"], ["当前乘坐的交通工具（实体）", "getVehicle_entity"], ["当前的乘客（实体）", "getPassenger_entity"], ["是否没有乘客", "isEmpty_entity"], ["是否在交通工具里", "isInsideVehicle_Boolean"], ["是否离开了交通工具", "leaveVehicle_Boolean"], ["速度向量", "getVelocity_vector"]], function (d) {
                this.sourceBlock_.updateDatatype_(d)
            });
            this.appendDummyInput("OPTION3").appendField("的").appendField(c, "OPTION2");
            this.setOutput(true);
            this.setPreviousStatement(false);
            this.setNextStatement(false)
        } else {
            if (a == "set") {
                if(this.getInput("VALUE")) {
                  this.removeInput("VALUE");
                }
                if(this.getInput("OPTION3")) {
                  this.removeInput("OPTION3");
                }
                this.unplug(true, true);
                var c = new Blockly.FieldDropdown([["自定义名", "setCustomName_String"], ["下落距离（Number）", "setFallDistance_Number"], ["当前的乘客（实体）", "setPassenger_entity"], ["速度向量", "setVelocity_vector"]], function (d) {
                    this.sourceBlock_.updateDatatype_(d)
                });
                this.appendDummyInput("OPTION3").appendField("的").appendField(c, "OPTION2");
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true);
                this.appendValueInput("VALUE").appendField("为")
            } else {
                alert("ERROR,DUDE!option1 == " + a)
            }
        }
        this.updateDatatype_(this.getFieldValue("OPTION2"))
    }, updateDatatype_: function (a) {
        var b = this.getFieldValue("OPTION2");
        var d = a.split("_");
        var c = d[1];
        if (this.getInput("VALUE") == null) {
            this.unplug(true, true);
            this.setOutput(true, c)
        } else {
            this.getInput("VALUE").setCheck(c)
        }
    }
};

Blockly.Blocks['world_spawnEntity'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("entityType").setCheck("entityType").appendField("生成实体");
        this.setInputsInline(true);
        this.setColour(175);
        this.setOutput(true, "entity");
        this.setTooltip("在指定的位置生成实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_getnearbyentities'] = {
    init: function () {
        this.appendValueInput("entity").setCheck(["player", "entity"]).appendField("实体");
        this.appendDummyInput().appendField("附近的实体列表");
        this.appendDummyInput().appendField("范围");
        this.appendValueInput("x").setCheck("Number").appendField("x");
        this.appendValueInput("y").setCheck("Number").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("z");
        this.setInputsInline(false);
        this.setOutput(true, "Array");
        this.setColour(175);
        this.setTooltip("某个实体周围一定范围内的所有实体列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entity_projectileshooter'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck("entity").appendField("抛射实体");
        this.appendDummyInput().appendField("的射手");
        this.setOutput(true, "entity");
        this.setColour(175);
        this.setTooltip("取出抛射实体的投手");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_fromname'] = {
    init: function () {
        this.appendValueInput("name").setCheck("String").appendField("名称为");
        this.appendDummyInput().appendField("的实体类型");
        this.setOutput(true, "entityType");
        this.setTooltip("名称为某值的的实体类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
        this.setColour(175)
    }
};

Blockly.Blocks['entitys_fromid'] = {
    init: function () {
        this.appendValueInput("id").setCheck("Number").appendField("ID为");
        this.appendDummyInput().appendField("的实体类型");
        this.setOutput(true, "entityType");
        this.setTooltip("ID为某值的的实体类型");
        this.setColour(175);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_typetwo'] = {
    init: function () {
        this.appendDummyInput().setAlign(Blockly.ALIGN_RIGHT).appendField("抛射物类型").appendField(new Blockly.FieldDropdown([["箭", "EntityType.ARROW"], ["鸡蛋", "EntityType.EGG"], ["雪球", "EntityType.SNOWBALL"], ["火球", "EntityType.FIREBALL"], ["鱼钩", "EntityType.FISHING_HOOK"], ["末影珍珠", "EntityType.ENDER_PEARL"], ["喷溅药水", "EntityType.SPLASH_POTION"]]), "entityType");
        this.setOutput(true, "entityType");
        this.setColour(175);
        this.setTooltip("其他实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_create'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("entityType").setCheck("entityType").appendField("生成实体");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("在指定的位置生成实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_entityremove'] = {
    init: function () {
        this.appendValueInput("entity").setCheck("entity").appendField("删除实体");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("删除实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['vector_create'] = {
    init: function () {
        this.appendDummyInput().appendField("创建向量");
        this.appendValueInput("x").appendField("X轴值");
        this.appendValueInput("y").appendField("Y轴值");
        this.appendValueInput("z").appendField("Z轴值");
        this.setOutput(true, "vector");
        this.setColour(175);
        this.setTooltip("创建向量");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['vector_getset'] = {
    init: function () {
        this.appendValueInput("vector").setCheck("vector").appendField("向量");
        var a = new Blockly.FieldDropdown([["相加", "add_input_vector_vector"], ["缩放", "multiply_input_Number_vector"], ["相减", "subtract_input_vector_vector"], ["相除", "divide_input_vector_vector"], ["得到X轴值", "getX_no_Number"], ["得到Y轴值", "getY_no_Number"], ["得到Z轴值", "getZ_no_Number"], ["得到块X轴值", "getBlockX_no_Number"], ["得到块Y轴值", "getBlockY_no_Number"], ["得到块Z轴值", "getBlockZ_no_Number"], ["设置X轴值", "setX_input_Number"], ["设置Y轴值", "setY_input_Number"], ["设置Z轴值", "setZ_input_Number"], ["转成位置", "toLocation_no_location"], ["距离", "distance_input_vector_Number"], ["夹角", "angle_input_vector_Number"], ["等于", "equals_input_vector_Boolean"], ["标准化", "normalize_no_vector"], ["长度", "length_no_Number"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.appendValueInput("VALUE").setCheck("vector");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(175);
        this.setTooltip("向量的相关操作")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var c = this.getFieldValue("OPTION");
        if (c != a) {
            var b = a.split("_");
            if (b[1] == "input") {
                this.unplug(true, true);
                if (this.getInput("VALUE") == null) {
                    this.appendValueInput("VALUE").setCheck(b[2])
                } else {
                    this.getInput("VALUE").setCheck(b[2])
                }
                this.setOutput(true, b[3])
            } else {
                if( this.getInput("VALUE") ) {
                  this.removeInput("VALUE");
                }
                this.unplug(true, true);
                this.setOutput(true, b[2])
            }
        }
    }
};

Blockly.Blocks['entitys_setvelocity'] = {
    init: function () {
        this.appendValueInput("entity").setCheck("entity");
        this.appendValueInput("velocity").setCheck("Number").appendField("速度增大");
        this.appendDummyInput().appendField("倍");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("改变实体的速度");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['vector_parabolic'] = {
    init: function () {
        this.appendDummyInput().appendField("抛物线运动向量");
        this.appendValueInput("from").setCheck("vector").appendField("开始位置向量");
        this.appendValueInput("to").setCheck("vector").appendField("目标位置向量");
        this.appendValueInput("height").setCheck("Number").appendField("到达高度");
        this.appendValueInput("gravity").setCheck("Number").appendField("重力值");
        this.setOutput(true, "vector");
        this.setColour(175);
        this.setTooltip("抛物线运动向量");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_arrow_getdamage'] = {
    init: function () {
        this.appendValueInput("arrow").setCheck("entity").appendField("箭");
        this.appendDummyInput().appendField("的伤害值");
        this.setOutput(true, "Number");
        this.setColour(175);
        this.setTooltip("得到箭实体的伤害值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_arrow_setdamage'] = {
    init: function () {
        this.appendValueInput("arrow").setCheck("entity").appendField("设置 箭");
        this.appendValueInput("Damage").setCheck("Number").appendField("的伤害值为");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("设置箭的伤害值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_horse_setsaddle'] = {
    init: function () {
        this.appendValueInput("horse").setCheck("entity").appendField("马");
        this.appendDummyInput().appendField("装马鞍");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("为实体马安装马鞍");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_horse_setarmor'] = {
    init: function () {
        this.appendValueInput("horse").setCheck("entity").appendField("马");
        this.appendValueInput("armor").appendField("装铠甲");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("为实体马安装铠甲");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_all'] = {
    init: function () {
        this.appendDummyInput().appendField("全部").appendField(new Blockly.FieldDropdown([["龙蛋", "dragonEgg"], ["空气", "air"], ["音符盒", "noteBlock"], ["基岩", "bedBlock"], ["充能铁轨", "poweredRail"], ["探测铁轨", "detectorRail"], ["粘性活塞", "pistonStickyBase"], ["蜘蛛丝", "web"], ["灌木", "longGrass"], ["枯死的灌木", "deadBush"], ["活塞", "pistonBase"], ["伸出的活塞臂", "pistonExtension"], ["羊毛", "wool"], ["被活塞移动的方块(36)", "pistonMovingPiece"], ["蒲公英", "yellowFlower"], ["玫瑰花", "redRose"], ["白蘑菇", "brownMushroom"], ["红蘑菇", "redMushroom"], ["金块", "goldBlock"], ["铁块", "ironBlock"], ["双石台阶", "doubleStep"], ["石台阶", "step"], ["砖块", "brick"], ["书架", "bookshelf"], ["苔石", "mossyCobblestone"], ["黑曜石", "obsidian"], ["火把", "torch"], ["火", "fire"], ["刷怪箱", "mobSpawner"], ["橡木楼梯", "woodStairs"], ["箱子", "chest"], ["红石线", "redstoneWire"], ["钻石矿石", "diamondOre"], ["钻石块", "diamondBlock"], ["工作台", "workbench"], ["小麦", "crops"], ["耕地", "soil"], ["熔炉", "furnace"], ["燃烧的熔炉", "burningFurnace"], ["站立的告示牌", "signPost"], ["木门", "woodenDoor"], ["梯子", "ladder"], ["铁轨", "rails"], ["圆石楼梯", "cobblestoneStairs"], ["墙上的告示牌", "wallSign"], ["拉杆", "lever"], ["石质压力板", "stonePlate"], ["铁门", "ironDoorBlock"], ["木质压力板", "woodPlate"], ["红石矿石", "redstoneOre"], ["发光的红石矿石", "glowingRedstoneOre"], ["红石火把（未开启）", "redstoneTorchOff"], ["红石火把（已开启）", "redstoneTorchOn"], ["按钮", "stoneButton"], ["雪", "snow"], ["冰", "ice"], ["雪块", "snowBlock"], ["仙人掌", "cactus"], ["粘土块", "clay"], ["甘蔗", "sugarCaneBlock"], ["唱片机", "jukebox"], ["橡木栅栏", "fence"], ["南瓜", "pumpkin"], ["虚空架", "netherrack"], ["灵魂沙", "soulSand"], ["萤石", "glowstone"], ["下界传送门", "portal"], ["南瓜灯", "jackOLantern"], ["蛋糕 ", "cakeBlock"], ["红石中继器（未开启）", "diodeBlockOff"], ["红石中继器（已开启）", "diodeBlockOn"], ["白色染色玻璃", "stainedGlass"], ["活版门", "trapDoor"], ["石头怪物蛋", "monsterEggs"], ["石砖", "smoothBrick"], ["白蘑菇块", "hugeMushroom1"], ["红蘑菇快", "hugeMushroom2"], ["铁栅栏", "ironFence"], ["玻璃板", "thinGlass"], ["西瓜", "melonBlock"], ["南瓜梗", "pumpkinStem"], ["西瓜梗", "melonStem"], ["藤曼", "vine"], ["橡木栅栏门", "fenceGate"], ["砖楼梯", "brickStairs"], ["石砖楼梯", "smoothStairs"], ["菌丝", "mycel"], ["睡莲", "waterLily"], ["地狱砖块", "netherBrick"], ["地狱栅栏", "netherFence"], ["地狱砖楼梯", "netherBrickStairs"], ["附魔台", "enchantmentTable"], ["酿造台", "brewingStand"], ["炼药锅", "cauldron"], ["末地传送门", "enderPortal"], ["末影传送门框架", "enderPortalFrame"], ["末地石", "enderStone"], ["红石灯（未开启）", "redstoneLampOff"], ["红石灯（已开启）", "redstoneLampOn"], ["双木台阶", "woodDoubleStep"], ["橡木台阶", "woodStep"], ["可可果", "cocoa"], ["沙石楼梯", "sandstoneStairs"], ["绿宝石矿石", "emeraldOre"], ["末影箱", "enderChest"], ["绊线钩", "tripwireHook"], ["绊线", "tripwire"], ["绿宝石块", "emeraldBlock"], ["云杉木楼梯", "spruceWoodStairs"], ["桦木楼梯", "birchWoodStairs"], ["丛林木楼梯", "jungleWoodStairs"], ["命令方块", "command"], ["信标", "beacon"], ["原石墙", "cobbleWall"], ["花盆", "flowerPot"], ["胡萝卜", "carrot"], ["马铃薯", "potato"], ["按钮", "woodButton"], ["头颅", "skullItem"], ["铁砧", "anvil"], ["陷阱箱", "trappedChest"], ["侧重压力板(轻质)", "goldPlate"], ["侧重压力板(重质)", "ironPlate"], ["红石比较器（未开启）", "redstoneComparatorOff"], ["红石比较器（已开启）", "redstoneComparatorOn"], ["阳光传感器", "daylightDetector"], ["红石块", "redstoneBlock"], ["下界石英矿石", "quartzOre"], ["漏斗", "hopper"], ["石英块", "quartzBlock"], ["石英楼梯", "quartzStairs"], ["激活铁轨", "activatorRail"], ["投掷器", "dropper"], ["白色染色粘土", "stainedClay"], ["白色染色玻璃板", "stainedGlassPane"], ["白色染色玻璃板", "leaves2"], ["金合欢木", "log2"], ["金合欢楼梯", "acaciaStairs"], ["深色橡木楼梯", "darkOakStairs"], ["粘液块", "slimeBlock"], ["屏障", "barrier"], ["铁活版门", "ironTrapdoor"], ["海晶石", "prismarine"], ["海晶灯", "seaLantern"], ["干草块", "hayBlock"], ["硬化粘土", "hardClay"], ["煤炭块", "coalBlock"], ["浮冰", "packedIce"], ["向日葵", "doublePlant"], ["站立的旗帜", "standingBanner"], ["墙上的旗帜", "wallBanner"], ["反向阳光传感器", "daylightDetectorInverted"], ["红沙石", "redSandstone"], ["红沙楼梯", "redSandstoneStairs"], ["双红沙石台阶", "doubleStoneSlab2"], ["红沙石台阶", "stoneSlab2"], ["云杉木栅栏门", "spruceFenceGate"], ["白桦木栅栏门", "birchFenceGate"], ["丛林木栅栏门", "jungleFenceGate"], ["深色木栅栏", "darkOakFenceGate"], ["金合欢木栅栏", "acaciaFenceGate"], ["云杉木栅栏", "spruceFence"], ["白桦木栅栏", "birchFence"], ["丛林木栅栏", "jungleFence"], ["深色橡木栅栏", "darkOakFence"], ["金合欢栅栏", "acaciaFence"], ["云杉木门", "spruceDoor"], ["白桦木门", "birchDoor"], ["丛林木门", "jungleDoor"], ["金合欢木门", "acaciaDoor"], ["深色橡木门", "darkOakDoor"], ["铁锹", "ironSpade"], ["铁镐", "ironPickaxe"], ["铁斧", "ironAxe"], ["打火石", "flintAndSteel"], ["苹果", "apple"], ["弓", "bow"], ["箭头", "arrow"], ["煤炭", "coal"], ["钻石", "diamond"], ["铁锭", "ironIngot"], ["金锭", "goldIngot"], ["木棍", "stick"], ["碗", "bowl"], ["蘑菇煲", "mushroomSoup"], ["金剑", "goldSword"], ["金铲子", "goldSpade"], ["金稿子", "goldPickaxe"], ["金斧头", "goldAxe"], ["线", "string"], ["羽毛", "feather"], ["火药", "sulphur"], ["木锄头", "woodHoe"], ["石锄头", "stoneHoe"], ["铁锄头", "ironHoe"], ["钻石锄头", "diamondHoe"], ["黄金锄头", "goldHoe"], ["种子", "seeds"], ["小麦", "wheat"], ["面包", "bread"], ["燧石", "flint"], ["猪肉", "pork"], ["熟猪排", "grilledPork"], ["画", "painting"], ["金苹果", "goldenApple"], ["告示牌", "sign"], ["橡木门", "woodDoor"], ["桶", "bucket"], ["水桶", "waterBucket"], ["岩浆桶", "lavaBucket"], ["矿车", "minecart"], ["马鞍", "saddle"], ["铁门", "ironDoor"], ["红石", "redstone"], ["雪球", "snowBall"], ["船", "boat"], ["皮革", "leather"], ["牛奶", "milkBucket"], ["红砖", "clayBrick"], ["粘土", "clayBall"], ["甘蔗", "sugarCane"], ["纸", "paper"], ["书", "book"], ["粘液球", "slimeBall"], ["运输矿车", "storageMinecart"], ["动力矿车", "poweredMinecart"], ["鸡蛋", "egg"], ["指南针", "compass"], ["钓鱼竿", "fishingRod"], ["钟", "watch"], ["萤石粉", "glowstoneDust"], ["生鱼", "rawFish"], ["熟鱼", "cookedFish"], ["墨囊", "inkSack"], ["骨头", "bone"], ["糖", "sugar"], ["蛋糕", "cake"], ["床", "bed"], ["红石中继器", "diode"], ["曲奇", "cookie"], ["地图", "map"], ["剪刀", "shears"], ["西瓜", "melon"], ["南瓜种子", "pumpkinSeeds"], ["西瓜种子", "melonSeeds"], ["生牛肉", "rawBeef"], ["牛排", "cookedBeef"], ["生鸡肉", "rawChicken"], ["熟鸡肉", "cookedChicken"], ["腐肉", "rottenFlesh"], ["末影珍珠", "enderPearl"], ["烈焰棒", "blazeRod"], ["恶魂之泪", "ghastTear"], ["金粒", "goldNugget"], ["地狱疣种植方块", "netherStalk"], ["水瓶", "potion"], ["玻璃瓶", "glassBottle"], ["蜘蛛眼", "spiderEye"], ["发酵蛛眼", "fermentedSpiderEye"], ["烈焰粉", "blazePowder"], ["岩浆膏", "magmaCream"], ["炼药锅", "cauldronItem"], ["末影之眼", "eyeOfEnder"], ["闪烁的西瓜", "speckledMelon"], ["生成蛋", "monsterEgg"], ["附魔瓶", "expBottle"], ["火焰弹", "fireball"], ["书与笔", "bookAndQuill"], ["成书", "writtenBook"], ["绿宝石", "emerald"], ["物品展示框", "itemFrame"], ["烤土豆", "bakedPotato"], ["毒马铃薯", "poisonousPotato"], ["空地图", "emptyMap"], ["金萝卜", "goldenCarrot"], ["萝卜钓竿", "carrotStick"], ["下界之星", "netherStar"], ["南瓜派", "pumpkinPie"], ["烟花火箭", "firework"], ["烟火之星", "fireworkCharge"], ["附魔书", "enchantedBook"], ["红石比较器", "redstoneComparator"], ["下界石英", "quartz"],  ["漏斗矿车", "hopperMinecart"], ["海晶碎片", "prismarineShard"], ["海晶沙粒", "prismarineCrystals"], ["生兔肉", "rabbit"], ["兔子肉", "cookedRabbit"], ["兔肉堡", "rabbitStew"], ["兔子脚", "rabbitFoot"], ["兔子皮", "rabbitHide"], ["盔甲架", "armorStand"], ["铁马铠", "ironBarding"], ["金马铠", "goldBarding"], ["钻石马铠", "diamondBarding"], ["缰绳", "leash"], ["命名牌", "nameTag"], ["命令方块矿车", "commandMinecart"], ["生羊肉", "mutton"], ["熟羊肉", "cookedMutton"], ["黑色旗帜", "banner"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("其他物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E7%89%A9%E5%93%81")
    }
};

Blockly.Blocks['entitys_horse_set'] = {
    init: function () {
        this.appendValueInput("horse").setCheck(["entity", "entitys"]).appendField("马");
        this.appendValueInput("variant").setCheck("horse_variant").appendField("设置变种");
        this.appendValueInput("color").setCheck("horse_color").appendField("颜色");
        this.appendValueInput("style").setCheck("horse_style").appendField("样式");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("设置实体马的样式");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_horse_variant'] = {
    init: function () {
        this.appendDummyInput().appendField("马变种").appendField(new Blockly.FieldDropdown([["马", "HORSE"], ["驴", "DONKEY"], ["骡", "MULE"], ["不死马", "UNDEAD_HORSE"], ["骷髅马", "SKELETON_HORSE"]]), "variant");
        this.setOutput(true, "horse_variant");
        this.setColour(175);
        this.setTooltip("马的各种变种");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_horse_color'] = {
    init: function () {
        this.appendDummyInput().appendField("马颜色").appendField(new Blockly.FieldDropdown([["白色", "WHITE"], ["乳脂色", "CREAMY"], ["栗褐色", "CHESTNUT"], ["棕色", "BROWN"], ["黑色", "BLACK"], ["灰色", "GRAY"], ["深棕色", "DARK_BROWN"]]), "color");
        this.setOutput(true, "horse_color");
        this.setColour(175);
        this.setTooltip("马的各种颜色");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['entitys_horse_style'] = {
    init: function () {
        this.appendDummyInput().appendField("马花色").appendField(new Blockly.FieldDropdown([["空", "NONE"], ["白", "WHITE"], ["白场", "WHITEFIELD"], ["白斑点", "WHITE_DOTS"], ["黑斑点", "BLACK_DOTS"]]), "style");
        this.setOutput(true, "horse_style");
        this.setColour(175);
        this.setTooltip("马的各种花色");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_wolf_func'] = {
    init: function () {
        this.appendValueInput("entityVar").setCheck("entity").appendField("狼");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["是否驯服", "setTamed"], ["主人", "setOwner"], ["目标", "setTarget"], ["是否坐下", "setSitting"]]), "functionName");
        this.appendValueInput("functionParam").setCheck(["Boolean", "player"]);
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("狼的相关参数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//p npc
//tested
Blockly.Blocks['npc_create'] = {
    init: function () {
        this.appendDummyInput().appendField("创建NPC");
        this.appendValueInput("type").setCheck("entityType").appendField("类型");
        this.appendValueInput("name").setCheck("String").appendField("名字");
        this.appendValueInput("location").setCheck("location").appendField("地点");
        this.appendValueInput("invulnerable").setCheck("Boolean").appendField("不受伤害");
        this.setOutput(true, "npc");
        this.setColour(155);
        this.setTooltip("创建一个NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//e
Blockly.Blocks['npc_age'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck("npc").appendField("设置NPC");
        this.appendDummyInput().appendField("为").appendField(new Blockly.FieldDropdown([["成年", "0"], ["宝宝", "-24000"]]), "age");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("设置NPC的岁数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//e
Blockly.Blocks['npc_method'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("设置NPC");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["失重", "Gravity"], ["盯住玩家", "LookClose"], ["可以被驾驭", "controll_true"], ["不可被驾驭", "controll_false"], ["可飞行", "Flyable_true"], ["不可飞行", "Flyable_false"]]), "method");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("设置NPC的相关特性");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//Pe
Blockly.Blocks['npc_teleport'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendValueInput("location").setCheck("location").appendField("传送到");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("将NPC传送到某个位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//e
Blockly.Blocks['npc_equip'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendValueInput("item").setCheck("itemstack").appendField("装备物品(堆)");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("给NPC装备");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//e
Blockly.Blocks['npc_mount'] = {
    init: function () {
        this.appendValueInput("player").setCheck(["player", "entitys", "entity", "LivingEntity"]).appendField("玩家");
        this.appendValueInput("npc").setCheck("npc").appendField("骑上");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("玩家骑上NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//pe
Blockly.Blocks['npc_usertp'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("将玩家");
        this.appendValueInput("npc").setCheck("npc").appendField("传送到NPC");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("将玩家传送到NPC处");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//t
Blockly.Blocks['npc_getval'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["的实体", "getEntity"], ["的名字", "getName"], ["的ID", "getId"]]), "method");
        this.setInputsInline(true);
        this.setOutput(true, ["String", "Number", "entity"]);
        this.setColour(155);
        this.setTooltip("得到NPC的相应属性");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//T
Blockly.Blocks['npc_npcall'] = {
    init: function () {
        this.appendDummyInput().appendField("已经创建的NPC列表");
        this.setInputsInline(true);
        this.setOutput(true, "Array");
        this.setColour(155);
        this.setTooltip("用户创建的所有NPC列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//tested
Blockly.Blocks['npc_destroy'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("消灭NPC");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("消灭NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//tested
Blockly.Blocks['npc_destroyall'] = {
    init: function () {
        this.appendDummyInput().appendField("消灭所有NPC");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("消灭所有NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_saveAll'] = {
    init: function () {
        this.appendDummyInput().appendField("保存所有NPC");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("保存所有NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//npc目标
Blockly.Blocks['npc_wandergoal'] = {
    init: function () {
        this.appendDummyInput().appendField("创建NPC漫游目标");
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendValueInput("xrange").setCheck("Number").appendField("水平漫游半径");
        this.appendValueInput("yrange").setCheck("Number").appendField("高度漫游半径");
        this.setOutput(true, "goal");
        this.setColour(155);
        this.setTooltip("创建NPC漫游目标");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_targetneargoal'] = {
    init: function () {
        this.appendDummyInput().appendField("创建NPC守卫目标");
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendValueInput("targets").setCheck("Array").appendField("防备生物类型列表");
        this.appendValueInput("aggressive").setCheck("Boolean").appendField("是否攻击");
        this.appendValueInput("radius").setCheck("Number").appendField("防守半径");
        this.setOutput(true, "goal");
        this.setColour(155);
        this.setTooltip("创建NPC守卫目标");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_goal_constructor'] = {
    init: function () {
        this.appendDummyInput().appendField("自定义NPC目标");
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendStatementInput("shouldExecute").appendField("是否开始执行");
        this.appendStatementInput("run").appendField("执行");
        this.setOutput(true, "goal");
        this.setColour(155);
        this.setTooltip("给为NCP自定义一个目标");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_navigatorparameters'] = {
    init: function () {
        this.appendDummyInput().appendField("导航参数");
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        var a = new Blockly.FieldDropdown([["得到发起攻击距离（块）", "ret_Number_attackRange"], ["设置发起攻击距离", "proc_void_attackRange.Number_arg1_块距离为"], ["得到攻击策略", "ret_attackstrategy_attackStrategy"], ["设置攻击策略", "proc_void_attackStrategy.attackstrategy_arg1_策略为"], ["是否避开水", "ret_Boolean_avoidWater"], ["设置是否避开水", "proc_void_avoidWater.Boolean_arg1_"], ["得到移动速度", "ret_Number_speed"], ["设置移动速度", "proc_void_speed.Number_arg1_速度值为"], ["得到静止时长（刻）", "ret_Number_stationaryTicks"], ["设置静止时长（刻）", "proc_void_stationaryTicks.Number_arg1_刻为"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(155);
        this.setTooltip("设置导航参数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c) ) {
              this.removeInput("arg" + c)
            }
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};

//npcmove

Blockly.Blocks['npc_move_location'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendDummyInput().appendField("移动到");
        this.appendValueInput("location").setCheck("location");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("NPC移动到某个位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_move_entity'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendDummyInput().appendField("跟随");
        this.appendValueInput("entity").setCheck(["entity", "player"]).appendField("实体");
        this.appendValueInput("aggressive").setCheck("Boolean").appendField("攻击");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("NPC移动到某个实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_attackstrategy_handle'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["攻击者", "attacker"], ["攻击目标", "target"]]), "name");
        this.setOutput(true, "LivingEntity");
        this.setColour(155);
        this.setTooltip("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_cancelnavigation'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendDummyInput().appendField("取消导航");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("消灭NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_attackstrategy'] = {
    init: function () {
        this.appendDummyInput().appendField("自定义攻击策略");
        this.appendStatementInput("handle").appendField("攻击");
        this.setOutput(true, "attackstrategy");
        this.setColour(155);
        this.setTooltip("自定义攻击策略");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//npc event
Blockly.Blocks['npc_event'] = {
    init: function () {
        this.appendDummyInput().appendField("监听NPC事件").appendField(new Blockly.FieldDropdown([["导航开始", "NavigationBeginEvent"], ["导航取消", "NavigationCancelEvent"], ["导航完成", "NavigationCompleteEvent"], ["导航替换", "NavigationReplaceEvent"], ["导航卡住", "NavigationStuckEvent"], ["NPC诞生", "NPCSpawnEvent"], ["NPC冲撞", "NPCCollisionEvent"], ["NPC燃烧", "NPCCombustEvent"], ["NPC创建", "NPCCreateEvent"], ["NPC被块伤害", "NPCDamageByBlockEvent"], ["NPC被实体伤害", "NPCDamageByEntityEvent"], ["NPC死亡", "NPCDeathEvent"], ["左键点击NPC", "NPCLeftClickEvent"], ["右键点击NPC", "NPCRightClickEvent"]]), "eventType");
        this.appendStatementInput("NAME").appendField("执行");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("监听NPC事件");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_event_npc'] = {
    init: function () {
        this.appendDummyInput().appendField("事件中的NPC");
        this.setInputsInline(true);
        this.setOutput(true, "npc");
        this.setColour(155);
        this.setTooltip("事件中的NPC");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};


Blockly.Blocks['npc_event_npcspawn_location'] = {
    init: function () {
        this.appendDummyInput().appendField("NPC诞生的位置");
        this.setInputsInline(true);
        this.setOutput(true, "location");
        this.setColour(155);
        this.setTooltip("诞生事件中NPC诞生的位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_event_npccollision_entity'] = {
    init: function () {
        this.appendDummyInput().appendField("撞到的实体");
        this.setInputsInline(true);
        this.setOutput(true, "entity");
        this.setColour(155);
        this.setTooltip("冲撞事件中NPC碰到的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_event_damagebyblock_damage'] = {
    init: function () {
        this.appendDummyInput().appendField("造成伤害的块");
        this.setInputsInline(true);
        this.setOutput(true, "block");
        this.setColour(155);
        this.setTooltip("造成伤害的块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_event_damagebyentity_damager'] = {
    init: function () {
        this.appendDummyInput().appendField("造成伤害的实体");
        this.setInputsInline(true);
        this.setOutput(true, "entity");
        this.setColour(155);
        this.setTooltip("造成伤害的实体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_event_npcclicker'] = {
    init: function () {
        this.appendDummyInput().appendField("点击的玩家");
        this.setInputsInline(true);
        this.setOutput(true, ["player", "InventoryHolder", "entity", "LivingEntity"]);
        this.setColour(155);
        this.setTooltip("点击的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['npc_set_goal'] = {
    init: function () {
        this.appendValueInput("npc").setCheck("npc").appendField("NPC");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["设置目标", "addGoal"], ["删除目标", "removeGoal"]]), "method");
        this.appendValueInput("goal").setCheck("goal").appendField("");
        this.appendValueInput("priority").setCheck("Number").appendField("优先级");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(155);
        this.setTooltip("给NPC设置目标");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
//npc ends


//add_items_yan
Blockly.Blocks['items_material_byname'] = {
    init: function () {
        this.appendDummyInput().appendField("名称为");
        this.appendValueInput("NAME").setCheck("String");
        this.appendDummyInput().appendField("的材质");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("根据名称或ID的到材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_smart_all_material_new'] = {
    init: function () {
        this.appendDummyInput("ALLMATERIAL").appendField("全部材质");
        var a = new Blockly.FieldTextInput("默认文本", function (b) {
            this.sourceBlock_.updateDropdown_(b)
        });
        this.appendDummyInput().appendField("匹配关键字").appendField(a, "KEYWORD");
        this.setInputsInline(true);
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("输入关键字找到需要的材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E7%89%A9%E5%93%81")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("key_word", this.getFieldValue("KEYWORD"));
        if (this.getInput("ALLMATERIAL")) {
            a.setAttribute("option", this.getFieldValue("item"))
        }
        return a
    }, domToMutation: function (a) {
        this.updateDropdown_(a.getAttribute("key_word"));
        if (this.getInput("ALLMATERIAL")) {
            this.setFieldValue(a.getAttribute("option"), "item")
        }
    }, updateDropdown_: function (b) {
        var h = [["空气", "AIR"], ["石头", "STONE"], ["草地", "GRASS"], ["泥土", "DIRT"], ["圆石", "COBBLESTONE"], ["木头", "WOOD"], ["树苗", "SAPLING"], ["基石", "BEDROCK"], ["水", "WATER"], ["静态水", "STATIONARY_WATER"], ["岩浆", "LAVA"], ["静态岩浆", "STATIONARY_LAVA"], ["沙", "SAND"], ["沙砾", "GRAVEL"], ["金矿石", "GOLD_ORE"], ["铁矿石", "IRON_ORE"], ["煤矿石", "COAL_ORE"], ["原木", "LOG"], ["树叶", "LEAVES"], ["海绵", "SPONGE"], ["玻璃", "GLASS"], ["青金石矿石", "LAPIS_ORE"], ["青金石块", "LAPIS_BLOCK"], ["发射器", "DISPENSER"], ["沙石", "SANDSTONE"], ["音符盒", "NOTE_BLOCK"], ["基岩", "BED_BLOCK"], ["充能铁轨", "POWERED_RAIL"], ["探测铁轨", "DETECTOR_RAIL"], ["粘性活塞", "PISTON_STICKY_BASE"], ["蜘蛛丝", "WEB"], ["灌木", "LONG_GRASS"], ["枯死的灌木", "DEAD_BUSH"], ["活塞", "PISTON_BASE"], ["伸出的活塞臂", "PISTON_EXTENSION"], ["羊毛", "WOOL"], ["被活塞移动的方块(36)", "PISTON_MOVING_PIECE"], ["蒲公英", "YELLOW_FLOWER"], ["玫瑰花", "RED_ROSE"], ["白蘑菇", "BROWN_MUSHROOM"], ["红蘑菇", "RED_MUSHROOM"], ["金块", "GOLD_BLOCK"], ["铁块", "IRON_BLOCK"], ["双石台阶", "DOUBLE_STEP"], ["石台阶", "STEP"], ["砖块", "BRICK"],  ["书架", "BOOKSHELF"], ["苔石", "MOSSY_COBBLESTONE"], ["黑曜石", "OBSIDIAN"], ["火把", "TORCH"], ["火", "FIRE"], ["刷怪箱", "MOB_SPAWNER"], ["橡木楼梯", "WOOD_STAIRS"], ["箱子", "CHEST"], ["红石线", "REDSTONE_WIRE"], ["钻石矿石", "DIAMOND_ORE"], ["钻石块", "DIAMOND_BLOCK"], ["工作台", "WORKBENCH"], ["小麦", "CROPS"], ["耕地", "SOIL"], ["熔炉", "FURNACE"], ["燃烧的熔炉", "BURNING_FURNACE"], ["站立的告示牌", "SIGN_POST"], ["木门", "WOODEN_DOOR"], ["梯子", "LADDER"], ["铁轨", "RAILS"], ["圆石楼梯", "COBBLESTONE_STAIRS"], ["墙上的告示牌", "WALL_SIGN"], ["拉杆", "LEVER"], ["石质压力板", "STONE_PLATE"], ["铁门块", "IRON_DOOR_BLOCK"], ["木质压力板", "WOOD_PLATE"], ["红石矿石", "REDSTONE_ORE"], ["发光的红石矿石", "GLOWING_REDSTONE_ORE"], ["红石火把（未开启）", "REDSTONE_TORCH_OFF"], ["红石火把（已开启）", "REDSTONE_TORCH_ON"], ["按钮", "STONE_BUTTON"], ["雪", "SNOW"], ["冰", "ICE"], ["雪块", "SNOW_BLOCK"], ["仙人掌", "CACTUS"], ["粘土块", "CLAY"], ["甘蔗", "SUGAR_CANE_BLOCK"], ["唱片机", "JUKEBOX"], ["橡木栅栏", "FENCE"], ["南瓜", "PUMPKIN"], ["虚空架", "NETHERRACK"], ["灵魂沙", "SOUL_SAND"], ["萤石", "GLOWSTONE"], ["下界传送门", "PORTAL"], ["南瓜灯", "JACK_O_LANTERN"], ["蛋糕", "CAKE_BLOCK"], ["红石中继器（未开启）", "DIODE_BLOCK_OFF"], ["红石中继器（已开启）", "DIODE_BLOCK_ON"], ["白色染色玻璃", "STAINED_GLASS"], ["活版门", "TRAP_DOOR"], ["怪物蛋", "MONSTER_EGGS"], ["石砖", "SMOOTH_BRICK"], ["白蘑菇块", "HUGE_MUSHROOM_1"], ["红蘑菇快", "HUGE_MUSHROOM_2"], ["铁栅栏", "IRON_FENCE"], ["玻璃板", "THIN_GLASS"], ["西瓜", "MELON_BLOCK"], ["南瓜梗", "PUMPKIN_STEM"], ["西瓜梗", "MELON_STEM"], ["藤曼", "VINE"], ["橡木栅栏门", "FENCE_GATE"], ["砖楼梯", "BRICK_STAIRS"], ["石砖楼梯", "SMOOTH_STAIRS"], ["菌丝", "MYCEL"], ["睡莲", "WATER_LILY"], ["地狱砖块", "NETHER_BRICK"], ["地狱栅栏", "NETHER_FENCE"], ["地狱砖楼梯", "NETHER_BRICK_STAIRS"], ["地狱疣", "NETHER_WARTS"], ["附魔台", "ENCHANTMENT_TABLE"], ["酿造台", "BREWING_STAND"], ["炼药锅", "CAULDRON"], ["末地传送门", "ENDER_PORTAL"], ["末影传送门框架", "ENDER_PORTAL_FRAME"], ["末地石", "ENDER_STONE"], ["龙蛋", "DRAGON_EGG"], ["红石灯（未开启）", "REDSTONE_LAMP_OFF"], ["红石灯（已开启）", "REDSTONE_LAMP_ON"], ["双木台阶", "WOOD_DOUBLE_STEP"], ["橡木台阶", "WOOD_STEP"], ["可可果", "COCOA"], ["沙石楼梯", "SANDSTONE_STAIRS"], ["绿宝石矿石", "EMERALD_ORE"], ["末影箱", "ENDER_CHEST"], ["绊线钩", "TRIPWIRE_HOOK"], ["绊线", "TRIPWIRE"], ["绿宝石块", "EMERALD_BLOCK"], ["云杉木楼梯", "SPRUCE_WOOD_STAIRS"], ["桦木楼梯", "BIRCH_WOOD_STAIRS"], ["丛林木楼梯", "JUNGLE_WOOD_STAIRS"], ["命令方块", "COMMAND"], ["信标", "BEACON"], ["原石墙", "COBBLE_WALL"], ["花盆", "FLOWER_POT"], ["胡萝卜", "CARROT"], ["马铃薯", "POTATO"], ["按钮", "WOOD_BUTTON"], ["头颅", "SKULL"], ["铁砧", "ANVIL"], ["陷阱箱", "TRAPPED_CHEST"], ["侧重压力板(轻质)", "GOLD_PLATE"], ["侧重压力板(重质)", "IRON_PLATE"], ["红石比较器（未开启）", "REDSTONE_COMPARATOR_OFF"], ["红石比较器（已开启）", "REDSTONE_COMPARATOR_ON"], ["阳光传感器", "DAYLIGHT_DETECTOR"], ["红石块", "REDSTONE_BLOCK"], ["下界石英矿石", "QUARTZ_ORE"], ["漏斗", "HOPPER"], ["石英块", "QUARTZ_BLOCK"], ["石英楼梯", "QUARTZ_STAIRS"], ["激活铁轨", "ACTIVATOR_RAIL"], ["投掷器", "DROPPER"], ["白色染色粘土", "STAINED_CLAY"], ["白色染色玻璃板", "STAINED_GLASS_PANE"], ["白色染色玻璃板", "LEAVES_2"], ["金合欢木", "LOG_2"], ["金合欢楼梯", "ACACIA_STAIRS"], ["深色橡木楼梯", "DARK_OAK_STAIRS"], ["粘液块", "SLIME_BLOCK"], ["屏障", "BARRIER"], ["铁活版门", "IRON_TRAPDOOR"], ["海晶石", "PRISMARINE"], ["海晶灯", "SEA_LANTERN"], ["干草块", "HAY_BLOCK"], ["地毯", "CARPET"], ["硬化粘土", "HARD_CLAY"], ["煤炭块", "COAL_BLOCK"], ["浮冰", "PACKED_ICE"], ["向日葵", "DOUBLE_PLANT"], ["站立的旗帜", "STANDING_BANNER"], ["墙上的旗帜", "WALL_BANNER"], ["反向阳光传感器", "DAYLIGHT_DETECTOR_INVERTED"], ["红沙石", "RED_SANDSTONE"], ["红沙楼梯", "RED_SANDSTONE_STAIRS"], ["双红沙石台阶", "DOUBLE_STONE_SLAB2"], ["红沙石台阶", "STONE_SLAB2"], ["云杉木栅栏门", "SPRUCE_FENCE_GATE"], ["白桦木栅栏门", "BIRCH_FENCE_GATE"], ["丛林木栅栏门", "JUNGLE_FENCE_GATE"], ["深色木栅栏", "DARK_OAK_FENCE_GATE"], ["金合欢木栅栏", "ACACIA_FENCE_GATE"], ["云杉木栅栏", "SPRUCE_FENCE"], ["白桦木栅栏", "BIRCH_FENCE"], ["丛林木栅栏", "JUNGLE_FENCE"], ["深色橡木栅栏", "DARK_OAK_FENCE"], ["金合欢栅栏", "ACACIA_FENCE"], ["云杉木门", "SPRUCE_DOOR"], ["白桦木门", "BIRCH_DOOR"], ["丛林木门", "JUNGLE_DOOR"], ["金合欢木门", "ACACIA_DOOR"], ["深色橡木门", "DARK_OAK_DOOR"], ["铁锹", "IRON_SPADE"], ["铁镐", "IRON_PICKAXE"], ["铁斧", "IRON_AXE"], ["打火石", "FLINT_AND_STEEL"], ["苹果", "APPLE"], ["弓", "BOW"], ["箭头", "ARROW"], ["煤炭", "COAL"], ["钻石", "DIAMOND"], ["铁锭", "IRON_INGOT"], ["金锭", "GOLD_INGOT"], ["铁剑", "IRON_SWORD"], ["木剑", "WOOD_SWORD"], ["木铲", "WOOD_SPADE"], ["木镐", "WOOD_PICKAXE"], ["木斧", "WOOD_AXE"], ["石剑", "STONE_SWORD"], ["石铲", "STONE_SPADE"], ["石镐", "STONE_PICKAXE"], ["石斧", "STONE_AXE"], ["钻石剑", "DIAMOND_SWORD"], ["钻石铲", "DIAMOND_SPADE"], ["钻石镐", "DIAMOND_PICKAXE"], ["钻石斧", "DIAMOND_AXE"], ["木棍", "STICK"], ["碗", "BOWL"], ["蘑菇煲", "MUSHROOM_SOUP"], ["金剑", "GOLD_SWORD"], ["金铲子", "GOLD_SPADE"], ["金稿子", "GOLD_PICKAXE"], ["金斧头", "GOLD_AXE"], ["线", "STRING"], ["羽毛", "FEATHER"], ["火药", "SULPHUR"], ["木锄头", "WOOD_HOE"], ["石锄头", "STONE_HOE"], ["铁锄头", "IRON_HOE"], ["钻石锄头", "DIAMOND_HOE"], ["黄金锄头", "GOLD_HOE"], ["种子", "SEEDS"], ["小麦", "WHEAT"], ["面包", "BREAD"], ["皮革头盔", "LEATHER_HELMET"], ["皮革胸甲", "LEATHER_CHESTPLATE"], ["皮革护腿", "LEATHER_LEGGINGS"], ["皮革靴子", "LEATHER_BOOTS"], ["铁链头盔", "CHAINMAIL_HELMET"], ["锁链胸甲", "CHAINMAIL_CHESTPLATE"], ["锁链护腿", "CHAINMAIL_LEGGINGS"], ["锁链靴子", "CHAINMAIL_BOOTS"], ["铁头盔", "IRON_HELMET"], ["铁胸甲", "IRON_CHESTPLATE"], ["铁护腿", "IRON_LEGGINGS"], ["铁靴子", "IRON_BOOTS"], ["钻石头盔", "DIAMOND_HELMET"], ["钻石胸甲", "DIAMOND_CHESTPLATE"], ["钻石护腿", "DIAMOND_LEGGINGS"], ["钻石靴子", "DIAMOND_BOOTS"], ["黄金头盔", "GOLD_HELMET"], ["黄金胸甲", "GOLD_CHESTPLATE"], ["黄金护腿", "GOLD_LEGGINGS"], ["黄金靴子", "GOLD_BOOTS"], ["燧石", "FLINT"], ["猪肉", "PORK"], ["熟猪排", "GRILLED_PORK"], ["画", "PAINTING"], ["金苹果", "GOLDEN_APPLE"], ["告示牌", "SIGN"], ["橡木门", "WOOD_DOOR"], ["桶", "BUCKET"], ["水桶", "WATER_BUCKET"], ["岩浆桶", "LAVA_BUCKET"], ["矿车", "MINECART"], ["马鞍", "SADDLE"], ["铁门", "IRON_DOOR"], ["红石", "REDSTONE"], ["雪球", "SNOW_BALL"], ["船", "BOAT"], ["皮革", "LEATHER"], ["牛奶", "MILK_BUCKET"], ["红砖", "CLAY_BRICK"], ["粘土", "CLAY_BALL"], ["甘蔗", "SUGAR_CANE"], ["纸", "PAPER"], ["书", "BOOK"], ["粘液球", "SLIME_BALL"], ["运输矿车", "STORAGE_MINECART"], ["动力矿车", "POWERED_MINECART"], ["鸡蛋", "EGG"], ["指南针", "COMPASS"], ["钓鱼竿", "FISHING_ROD"], ["钟", "WATCH"], ["萤石粉", "GLOWSTONE_DUST"], ["生鱼", "RAW_FISH"], ["熟鱼", "COOKED_FISH"], ["墨囊", "INK_SACK"], ["骨头", "BONE"], ["糖", "SUGAR"], ["蛋糕", "CAKE"], ["床", "BED"], ["红石中继器", "DIODE"], ["曲奇", "COOKIE"], ["地图", "MAP"], ["剪刀", "SHEARS"], ["西瓜", "MELON"], ["南瓜种子", "PUMPKIN_SEEDS"], ["西瓜种子", "MELON_SEEDS"], ["生牛肉", "RAW_BEEF"], ["牛排", "COOKED_BEEF"], ["生鸡肉", "RAW_CHICKEN"], ["熟鸡肉", "COOKED_CHICKEN"], ["腐肉", "ROTTEN_FLESH"], ["末影珍珠", "ENDER_PEARL"], ["烈焰棒", "BLAZE_ROD"], ["恶魂之泪", "GHAST_TEAR"], ["金粒", "GOLD_NUGGET"], ["地狱疣种植方块", "NETHER_STALK"], ["水瓶", "POTION"], ["玻璃瓶", "GLASS_BOTTLE"], ["蜘蛛眼", "SPIDER_EYE"], ["发酵蛛眼", "FERMENTED_SPIDER_EYE"], ["烈焰粉", "BLAZE_POWDER"], ["岩浆膏", "MAGMA_CREAM"], ["酿造台物品", "BREWING_STAND_ITEM"], ["炼药锅物品", "CAULDRON_ITEM"], ["末影之眼", "EYE_OF_ENDER"], ["闪烁的西瓜", "SPECKLED_MELON"], ["生成蛋", "MONSTER_EGG"], ["附魔瓶", "EXP_BOTTLE"], ["火焰弹", "FIREBALL"], ["书与笔", "BOOK_AND_QUILL"], ["成书", "WRITTEN_BOOK"], ["绿宝石", "EMERALD"], ["物品展示框", "ITEM_FRAME"], ["花盆物品", "FLOWER_POT_ITEM"], ["胡萝卜物品", "CARROT_ITEM"], ["马铃薯物品", "POTATO_ITEM"], ["烤马铃薯", "BAKED_POTATO"], ["毒马铃薯", "POISONOUS_POTATO"], ["空地图", "EMPTY_MAP"], ["金萝卜", "GOLDEN_CARROT"], ["头颅物品", "SKULL_ITEM"], ["萝卜钓竿", "CARROT_STICK"], ["下界之星", "NETHER_STAR"], ["南瓜派", "PUMPKIN_PIE"], ["烟花火箭", "FIREWORK"], ["烟火之星", "FIREWORK_CHARGE"], ["附魔书", "ENCHANTED_BOOK"], ["红石比较器", "REDSTONE_COMPARATOR"], ["地狱砖块物品", "NETHER_BRICK_ITEM"], ["下界石英", "QUARTZ"], ["漏斗矿车", "HOPPER_MINECART"], ["海晶碎片", "PRISMARINE_SHARD"], ["海晶沙粒", "PRISMARINE_CRYSTALS"], ["生兔肉", "RABBIT"], ["兔子肉", "COOKED_RABBIT"], ["兔肉堡", "RABBIT_STEW"], ["兔子脚", "RABBIT_FOOT"], ["兔子皮", "RABBIT_HIDE"], ["盔甲架", "ARMOR_STAND"], ["铁马铠", "IRON_BARDING"], ["金马铠", "GOLD_BARDING"], ["钻石马铠", "DIAMOND_BARDING"], ["缰绳", "LEASH"], ["命名牌", "NAME_TAG"], ["命令方块矿车", "COMMAND_MINECART"], ["生羊肉", "MUTTON"], ["熟羊肉", "COOKED_MUTTON"], ["黑色旗帜", "BANNER"], ["云杉木门物品", "SPRUCE_DOOR_ITEM"], ["白桦木门物品", "BIRCH_DOOR_ITEM"], ["丛林木门物品", "JUNGLE_DOOR_ITEM"], ["金合欢木门物品", "ACACIA_DOOR_ITEM"], ["深色橡木门物品", "DARK_OAK_DOOR_ITEM"], ["金唱片", "GOLD_RECORD"], ["绿唱片", "GREEN_RECORD"], ["唱片3", "RECORD_3"], ["唱片4", "RECORD_4"], ["唱片5", "RECORD_5"], ["唱片6", "RECORD_6"], ["唱片7", "RECORD_7"], ["唱片8", "RECORD_8"], ["唱片9", "RECORD_9"], ["唱片10", "RECORD_10"], ["唱片11", "RECORD_11"], ["唱片12", "RECORD_12"]];
        var g = [];
        for (var a in h) {
            var d = h[a];
            if ((d[0]).indexOf(b) != (-1)) {
                g.push(d)
            }
        }
        g.push(["", "null"]);
        var f = new Blockly.FieldDropdown(g);
        var e = this.getFieldValue("item");
        if(this.getInput("ALLMATERIAL").containsField("item")) {
          this.getInput("ALLMATERIAL").removeField("item");
        }
        this.getInput("ALLMATERIAL").appendField(f, "item");
        var c = false;
        for (var a in g) {
            var d = g[a];
            if (d[1] == e) {
                c = true;
                break
            }
        }
        if (c && e != "null") {
            this.setFieldValue(e, "item")
        }
    }
};

Blockly.Blocks['items_weapon_material'] = {
    init: function () {
        this.appendDummyInput().appendField("武器材质").appendField(new Blockly.FieldDropdown([["弓", "bow"], ["箭", "arrow"], ["木剑", "woodSword"], ["石剑", "stoneSword"], ["铁剑", "ironSword"], ["黄金剑", "goldSword"], ["钻石剑", "diamondSword"], ["鸡蛋", "egg"], ["雪球", "snowBall"], ["钓鱼竿", "fishingRod"], ["末影珍珠", "enderPortal"], ["打火石", "flintAndSteel"], ["火焰弹", "fireworkCharge"], ["岩浆桶", "lavaBucket"], ["桶", "bucket"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("武器材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%AD%A6%E5%99%A8")
    }
};

Blockly.Blocks['items_decorate_material'] = {
    init: function () {
        this.appendDummyInput().appendField("装饰材质").appendField(new Blockly.FieldDropdown([["地毯", "carpet"], ["玻璃", "glass"], ["海绵", "sponge"], ["叶子", "leaves"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("装饰物品材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};

Blockly.Blocks['items_architecture_material'] = {
    init: function () {
        this.appendDummyInput().appendField("建筑材质").appendField(new Blockly.FieldDropdown([["石头", "stone"], ["草地", "grass"], ["泥土", "dirt"], ["圆石", "cobblestone"], ["木头", "wood"], ["基石", "bedrock"], ["水", "water"], ["静态水", "stationaryWater"], ["岩浆", "lava"], ["静态岩浆", "stationaryLava"], ["沙", "sand"], ["沙砾", "gravel"], ["金矿石", "goldOre"], ["铁矿石", "ironOre"], ["煤矿石", "coalOre"], ["原木", "log"], ["青金石矿石", "lapisOre"], ["青金石块", "lapisBlock"], ["沙石", "sandstone"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("建筑物品材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};

Blockly.Blocks['items_food_material'] = {
    init: function () {
        this.appendDummyInput().appendField("食物材质").appendField(new Blockly.FieldDropdown([["金苹果", "goldenApple"], ["苹果", "apple"], ["胡萝卜", "carrot"], ["金胡萝卜", "goldenCarrot"], ["南瓜派", "pumpkinPie"], ["生鱼肉", "rawFish"], ["熟鱼肉", "cookedFish"], ["蛋糕", "cake"], ["饼干", "cookie"], ["骨头", "bone"], ["白糖", "sugar"], ["甜瓜", "melon"], ["生牛肉", "rawBeef"], ["烤牛肉", "cookedBeef"], ["兔肉煲", "rabbitStew"], ["生鸡肉", "rawChicken"], ["熟鸡肉", "cookedChicken"], ["烤马铃薯", "bakedPotato"], ["马铃薯", "potato"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("食物材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A3%9F%E7%89%A9")
    }
};

Blockly.Blocks['items_tool_material'] = {
    init: function () {
        this.appendDummyInput().appendField("工具材质").appendField(new Blockly.FieldDropdown([["钻石铲", "diamondSpade"], ["钻石斧", "diamondAxe"], ["钻石锄", "diamondHoe"], ["钻石镐", "diamondPickaxe"], ["黄金铲", "goldSpade"], ["黄金斧", "goldAxe"], ["黄金锄", "goldHoe"], ["黄金镐", "goldPickaxe"], ["铁铲", "ironSpade"], ["铁斧", "ironAxe"], ["铁锄", "ironHoe"], ["铁镐", "ironPickaxe"], ["石铲", "stoneSpade"], ["石斧", "stoneAxe"], ["石锄", "stoneHoe"], ["石镐", "stonePickaxe"], ["木铲", "woodSpade"], ["木斧", "woodAxe"], ["木锄", "woodHoe"], ["木镐", "woodPickaxe"], ["桶", "bucket"], ["水桶", "waterBucket"], ["岩浆桶", "lavaBucket"], ["剪刀", "shears"], ["打火石", "flintAndSteel"], ["钓鱼竿", "fishingRod"], ["胡萝卜钓竿", "carrotOnAStick"], ["地图", "map"], ["发射器", "dispenser"], ["指南针", "compass"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("工具材质");
        this.setHelpUrl("http://minecraft.gamepedia.com/Item#Tools")
    }
};

Blockly.Blocks['items_armor_material'] = {
    init: function () {
        this.appendDummyInput().appendField("盔甲材质").appendField(new Blockly.FieldDropdown([["盔甲架", "armorStand"], ["皮革头盔", "leatherHelmet"], ["皮革胸甲", "leatherChestplate"], ["皮革护腿", "leatherLeggings"], ["皮革靴子", "leatherBoots"], ["铁链头盔", "chainmailHelmet"], ["锁链胸甲", "chainmailChestplate"], ["锁链护腿", "chainmailLeggings"], ["锁链靴子", "chainmailBoots"], ["铁头盔", "ironHelmet"], ["铁胸甲", "ironChestplate"], ["铁护腿", "ironLeggings"], ["铁靴子", "ironBoots"], ["黄金头盔", "goldHelmet"], ["黄金胸甲", "goldChestplate"], ["黄金护腿", "goldLeggings"], ["黄金靴子", "goldBoots"], ["钻石头盔", "diamondHelmet"], ["钻石胸甲", "diamondChestplate"], ["钻石护腿", "diamondLeggings"], ["钻石靴子", "diamondBoots"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("盔甲材质");
        this.setHelpUrl("http://minecraft.gamepedia.com/Item#Tools")
    }
};

Blockly.Blocks['items_musicdiscs_material'] = {
    init: function () {
        this.appendDummyInput().appendField("唱片材质").appendField(new Blockly.FieldDropdown([["唱片机", "jukebox"], ["金唱片", "goldRecord"], ["绿唱片", "greenRecord"], ["唱片3", "record3"], ["唱片4", "record4"], ["唱片5", "record5"], ["唱片6", "record6"], ["唱片7", "record7"], ["唱片8", "record8"], ["唱片9", "record9"], ["唱片10", "record10"], ["唱片11", "record11"], ["唱片12", "record12"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("唱片材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};

Blockly.Blocks['items_potion_material'] = {
    init: function () {
        this.appendDummyInput().appendField("酿制药水材质").appendField(new Blockly.FieldDropdown([["恶魂之泪", "ghastTear"], ["玻璃瓶", "glassBottle"], ["药水", "potion"], ["烈焰粉", "blazePowder"], ["萤石粉", "glowstoneDust"], ["酿造台", "brewingStand"]]), "item");
        this.setOutput(true, "Material");
        this.setColour(100);
        this.setTooltip("酿制药水相关材质");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};

Blockly.Blocks['items_itemstack'] = {
  init: function () {
    this.appendDummyInput().appendField("创建物品堆");
    this.appendValueInput("type").setCheck("Material").appendField("材质");
    this.appendValueInput("amount").setCheck("Number").appendField("数量");
    this.setInputsInline(false);
    this.setOutput(true, "item");
    this.setColour(100);
    this.setTooltip("创建物品堆");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_itemstack2'] = {
  init: function () {
    this.appendDummyInput().appendField("创建物品堆");
    this.appendValueInput("type").setCheck("Material").appendField("材质");
    this.appendValueInput("amount").setCheck("Number").appendField("数量");
    this.appendValueInput("damage").setCheck("Number").appendField("附加值(耐久值)");
    this.setInputsInline(false);
    this.setOutput(true, "item");
    this.setColour(100);
    this.setTooltip("创建物品堆");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_itemstack_create'] = {
    init: function () {
        this.appendDummyInput().appendField("创建物品堆");
        this.appendValueInput("type").setCheck("Material").appendField("材质");
        this.appendValueInput("amount").setCheck("Number").appendField("数量");
        this.appendValueInput("damage").setCheck("Number").appendField("附加值(耐久值)");
        this.appendValueInput("name").setCheck("String").appendField("自定义名称");
        this.appendValueInput("lore").setCheck("Array").appendField("注释(信息列表)");
        this.setInputsInline(false);
        this.setOutput(true, "itemstack");
        this.setColour(100);
        this.setTooltip("创建物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_itemstack_getset'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["获得 物品堆", "get"], ["设置 物品堆", "set"]], function (c) {
            this.sourceBlock_.updateShape_(c)
        });
        this.appendValueInput("itemstack").setCheck("itemstack").appendField(a, "OPTION1");
        var b = new Blockly.FieldDropdown([["材质", "Type"], ["数量", "Amount"], ["附加值", "Durability"], ["展示名称", "DisplayName"], ["注释列表", "Lore"]], function (c) {
            this.sourceBlock_.updateDatatype_(c)
        });
        this.appendDummyInput().appendField("的").appendField(b, "OPTION2");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(100);
        this.setTooltip("物品多功能积木  材质 物品数量 物品附加值 物品展示名称 物品注释列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        a.setAttribute("option2", this.getFieldValue("OPTION2"));
        return a
    }, domToMutation: function (c) {
        var b = c.getAttribute("option1");
        var a = c.getAttribute("option2");
        this.updateShape_(b);
        this.updateDatatype_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a == "get") {
                if( this.getInput("VALUE") ) {
                  this.removeInput("VALUE");
                }
                this.unplug(true, true);
                this.setOutput(true);
                this.setPreviousStatement(false);
                this.setNextStatement(false)
            } else {
                if (a == "set") {
                    this.unplug(true, true);
                    this.setOutput(false);
                    this.setPreviousStatement(true);
                    this.setNextStatement(true);
                    this.appendValueInput("VALUE").appendField("为")
                } else {
                    alert("ERROR,DUDE!option1 == " + a)
                }
            }
        }
        this.updateDatatype_(this.getFieldValue("OPTION2"))
    }, updateDatatype_: function (a) {
        var b = this.getFieldValue("OPTION2");
        var c;
        switch (a) {
            case"Type":
                c = "Material";
                break;
            case"Amount":
                c = "Number";
                break;
            case"Durability":
                c = "Number";
                break;
            case"DisplayName":
                c = "String";
                break;
            case"Lore":
                c = "Array";
                break;
            default:
                alert("ERROR,DUDE!NO DATATYPE FOUND!")
        }
        if (this.getInput("VALUE") == null) {
            this.unplug(true, true);
            this.setOutput(true, c)
        } else {
            this.getInput("VALUE").setCheck(c)
        }
    }
};

Blockly.Blocks['items_players_itemstackinhand'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("");
        this.appendDummyInput().appendField("手中的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(100);
        this.setTooltip("取得玩家手上的物品堆--废弃");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['world_drop_itemstack'] = {
    init: function () {
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.appendValueInput("item").setCheck("itemstack").appendField("掉落物品堆");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(100);
        this.setTooltip("在某个位置掉落物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_armor_color_office'] = {
    init: function () {
        this.appendValueInput("armor").setCheck("itemstack").appendField("物品堆(仅皮革装备)");
        this.appendDummyInput().appendField("染色为").appendField(new Blockly.FieldColour("#ff0000"), "color");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(105);
        this.setTooltip("给皮革装备染色 ");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['pe_block_setcolor'] = {
    init: function () {
        this.appendDummyInput().appendField("设置块的颜色");
        this.appendValueInput("blockId").setCheck("Number").appendField("块ID");
        this.appendValueInput("colors").setCheck("Array").appendField("颜色值数组");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(320);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_inventory_setitem'] = {
    init: function () {
        this.appendDummyInput().appendField("在物品栏里放置物品堆");
        this.appendValueInput("inventory").setCheck("inventory").appendField("物品栏");
        this.appendValueInput("index").setCheck("Number").appendField("物品栏槽位(从0开始)");
        this.appendValueInput("item").setCheck("itemstack").appendField("物品堆");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(100);
        this.setTooltip("设置物品栏的物品堆，注意位置索引从0开始");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_getinventory'] = {
    init: function () {
        this.appendValueInput("holder").setCheck(["player", "InventoryHolder"]).appendField("");
        this.appendDummyInput().appendField("的物品栏");
        this.setInputsInline(true);
        this.setOutput(true, "inventory");
        this.setColour(100);
        this.setTooltip("取所有者的物品栏");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_playerinventory'] = {
    init: function () {
        this.appendValueInput("player").setCheck(["player", "HumanEntity"]);
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["打开 物品栏", "openInventory"], ["关闭 物品栏", "closeInventory"], ["更新 物品栏", "updateInventory"]], function (a) {
            this.sourceBlock_.updateShape_(a)
        }), "method");
        this.appendValueInput("inventory").setCheck("inventory");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(111);
        this.setTooltip("玩家物品栏的相关操作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("method", this.getFieldValue("method"));
        return a
    }, domToMutation: function (a) {
        var b = a.getAttribute("method");
        this.updateShape_(b)
    }, updateShape_: function (b) {
        var a = this.getFieldValue("method");
        if (a != b) {
            if (b == "openInventory") {
                this.appendValueInput("inventory").setCheck("inventory")
            } else {
                if( this.getInput("inventory") ) {
                  this.removeInput("inventory")
                }
            }
        }
    }
};

Blockly.Blocks['items_createinventory'] = {
    init: function () {
        this.appendDummyInput().appendField("创建物品栏");
        this.appendValueInput("player").setCheck(["player", "InventoryHolder"]).appendField("所有者");
        this.appendValueInput("num").setCheck("Number").appendField("数量（9的倍数）");
        this.appendValueInput("name").setCheck("String").appendField("名称（小于32个字符）");
        this.setInputsInline(false);
        this.setOutput(true, "inventory");
        this.setColour(111);
        this.setTooltip("创建物品栏");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }
};

Blockly.Blocks['items_inventory_method'] = {
    init: function () {
        this.appendValueInput("inventory").setCheck("inventory").appendField("物品栏");
        var a = new Blockly.FieldDropdown([["取槽位上的物品堆", "ret_itemstack_getItem.Number_arg1_槽位"], ["清除槽位上的物品堆", "proc_void_clear.Number_arg1_槽位"], ["清除所有物品", "proc_void_clear"], ["根据物品堆删除物品堆", "proc_void_remove.itemstack_arg1_物品堆"], ["根据材质删除物品堆", "proc_void_remove.Material_arg1_材质"], ["是否存在物品堆", "ret_Boolean_contains.itemstack_arg1_物品堆"], ["是否存在这种材质的物品堆", "ret_Boolean_contains.Material_arg1_材质"], ["设置物品堆放的最大值", "proc_void_setMaxStackSize.Number_arg1_堆放最大值"], ["取物品堆列表", "ret_Array_getContents"], ["取标题", "ret_String_getTitle"], ["取名称", "ret_String_getName"], ["取最大容量", "ret_Number_getSize"], ["取最大堆放值", "ret_Number_getMaxStackSize"], ["取对应材质的物品堆Map(格式：{槽位:物品堆})", "ret_map_all.Material_arg1_材质"], ["取所有者", "ret_player_getHolder"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(111);
        this.setTooltip("物品栏的相关数据和操作 取最大堆放值 取槽位上的物品堆 取所有者 取对应材质的物品堆Map(格式：{槽位:物品堆}) 清除所有物品 是否存在这种材质的物品堆 是否存在物品堆 根据材质删除物品堆 取标题 清除槽位上的物品堆 取名称 取物品堆列表 根据物品堆删除物品堆 取最大容量 设置物品堆放的最大值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (d) {
        var f = this.getFieldValue("OPTION");
        var a = 1;
        var e = d.split(".");
        for (var c = 1; c < a + 1; c++) {
            if( this.getInput("arg" + c)) {
              this.removeInput("arg" + c)
            }
        }
        for (var c = 0; c < e.length; c++) {
            this.unplug(true, true);
            var b = e[c].split("_");
            if (c == 0) {
                if (b[0] == "ret") {
                    this.setOutput(true, b[1]);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false)
                } else {
                    if (b[0] == "proc") {
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    }
                }
            } else {
                this.appendValueInput(b[1]).setCheck(b[0]).appendField(b[2])
            }
        }
    }
};



Blockly.Blocks['item_setLivingEquip'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["获得 生物", "get"], ["设置 生物", "set"]], function (c) {
            this.sourceBlock_.updateShape_(c)
        });
        this.appendValueInput("player").setCheck(["player", "entity", "LivingEntity"]).appendField(a, "OPTION1");
        var b = new Blockly.FieldDropdown([["手上 的物品堆", "ItemInHand"], ["头盔 的物品堆", "Helmet"], ["胸甲 的物品堆", "Chestplate"], ["护腿 的物品堆", "Leggings"], ["靴子 的物品堆", "Boots"]], function (c) {
            this.sourceBlock_.updateDatatype_(c)
        });
        this.appendDummyInput().appendField("").appendField(b, "OPTION2");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(100);
        this.setHelpUrl("http://HWCraft.com");
        this.setTooltip("生物装备")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        a.setAttribute("option2", this.getFieldValue("OPTION2"));
        return a
    }, domToMutation: function (c) {
        var b = c.getAttribute("option1");
        var a = c.getAttribute("option2");
        this.updateShape_(b);
        this.updateDatatype_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a == "get") {
                if( this.getInput("VALUE") ) {
                  this.removeInput("VALUE");
                }
                this.unplug(true, true);
                this.setOutput(true);
                this.setPreviousStatement(false);
                this.setNextStatement(false)
            } else {
                if (a == "set") {
                    this.unplug(true, true);
                    this.setOutput(false);
                    this.setPreviousStatement(true);
                    this.setNextStatement(true);
                    this.appendValueInput("VALUE").appendField("为")
                } else {
                    alert("ERROR,DUDE!option1 == " + a)
                }
            }
        }
        this.updateDatatype_(this.getFieldValue("OPTION2"))
    }, updateDatatype_: function (a) {
        if (this.getInput("VALUE") == null) {
            this.unplug(true, true);
            this.setOutput(true, "itemstack")
        } else {
            this.getInput("VALUE").setCheck("itemstack")
        }
    }
};

Blockly.Blocks['items_clearrecipes_office'] = {
    init: function () {
        this.appendDummyInput().appendField("删除所有合成配方");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(100);
        this.setTooltip("删除所有合成配方");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_resetrecipes_office'] = {
    init: function () {
        this.appendDummyInput().appendField("还原原版合成配方");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(100);
        this.setTooltip("恢复原版合成配方");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_addfurnacerecipe_office'] = {
    init: function () {
        this.appendDummyInput().appendField("添加熔炉烧制配方");
        this.appendValueInput("from").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField("材质(输入)");
        this.appendValueInput("to").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField("物品堆(输出)");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(100);
        this.setTooltip("添加熔炉烧制配方");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['items_addtinyshapedrecipe_office'] = {
    init: function () {
        this.appendDummyInput().appendField("添加指定合成配方");
        this.appendValueInput("recipe_a").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVtAWEDS0N5Cam8HAAAAI0lEQVQI12OAANHAUNEABqmJjAICyCREHEWNgCBQHE6SoQYAnGEKscD23eYAAAAASUVORK5CYII=", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_b").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIklEQVQI12OAANHAUNEABgHBlQICyCREHE0NI1AcTpKuBgC7VwsLeD0hEwAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_c").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIUlEQVQI12OAANHAUNEABgFBRqkJyCREHF2NgAAySaoaAJeHCrEEjyySAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_d").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAJUlEQVQI12OAANHAUNEABgFBRgEBZBIijqJGaiJQHE7C1RBvDgBiKQqxlKzE2wAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_e").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAJElEQVQI12OAANHAUNEABgFBRgEBZBIijqZmJUgWQULEiTcHAHR3CwvAs0tkAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_f").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAI0lEQVQI12OAANHAUNEABgFBRgEBZBIijq5GagIyCREn3hwAXU8KsSDkjMkAAAAASUVORK5CYII=", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_g").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAI0lEQVQI12OAANHAUNEABgFBRgEBZBIiTrIaqYlAcTiJpgYAJ/EKsYu7KwsAAAAASUVORK5CYII=", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_h").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIklEQVQI12OAANHAUNEABgFBRgEBZBIiToaalUBxOImqBgAtlwsLWinrewAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_i").setCheck("Material").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIUlEQVQI12OAANHAUNEABgFBRgEBZBIiTo4aqQnIJLIaACMXCrHdWNJjAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("材质");
        this.appendValueInput("recipe_out").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField("合成的物品(堆)");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(100);
        this.setTooltip("自定义合成配方");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['signs_signsmenu'] = {
    init: function () {
        this.appendDummyInput().appendField("定义告示牌菜单");
        this.appendValueInput("title").setCheck("String").appendField("标题");
        this.appendValueInput("options").setCheck("Array").appendField("选项");
        this.appendStatementInput("statement").appendField("切换时执行");
        this.setOutput(true);
        this.setColour(100);
        this.setTooltip("定义告示牌菜单的标题、选项、以及切换后的动作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/101")
    }
};

Blockly.Blocks['signs_signsmenu_index'] = {
    init: function () {
        this.appendDummyInput().appendField("被选中项的索引");
        this.setOutput(true, "Number");
        this.setColour(100);
        this.setTooltip("告示牌被选中项的索引");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/101")
    }
};

Blockly.Blocks['signs_signsmenu_text'] = {
    init: function () {
        this.appendDummyInput().appendField("被选中的文字");
        this.setOutput(true, "String");
        this.setColour(100);
        this.setTooltip("告示牌被选中项的文字");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/101")
    }
};

Blockly.Blocks['signs_settargetsign'] = {
    init: function () {
        this.appendDummyInput().appendField("创建告示牌菜单");
        this.appendValueInput("signsmenu").appendField("定义");
        this.appendValueInput("sign").setCheck("blockstate").appendField("告示牌(块状态)");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(100);
        this.setTooltip("创建告示牌菜单");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/101")
    }
};

Blockly.Blocks['enchantments_add_enchantment'] = {
    init: function () {
        this.appendDummyInput().appendField("附魔物品");
        this.appendValueInput("ItemStack").setCheck("itemstack").appendField("物品堆");
        this.appendValueInput("Enchantment").setCheck("enchantment").appendField("附魔类型");
        this.appendValueInput("EnchantLevel").setCheck("Number").appendField("等级");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip("对指定的物品进行附魔");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_of_armor'] = {
    init: function () {
        this.appendDummyInput().appendField("盔甲").appendField(new Blockly.FieldDropdown([["保护", "PROTECTION_ENVIRONMENTAL"], ["火焰保护", "PROTECTION_FIRE"], ["摔落保护", "PROTECTION_FALL"], ["爆炸保护", "PROTECTION_EXPLOSIONS"], ["弹射物保护", "PROTECTION_PROJECTILE"], ["水下呼吸", "OXYGEN"], ["水下速掘", "WATER_WORKER"], ["荆棘", "THORNS"], ["深海探索者", "DEPTH_STRIDER"]]), "enchantments");
        this.setOutput(true, "enchantment");
        this.setColour(111);
        this.setTooltip("适用于盔甲的附魔种类");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_add_unsafeenchantment'] = {
    init: function () {
        this.appendDummyInput().appendField("非安全附魔物品");
        this.appendValueInput("ItemStack").setCheck("itemstack").appendField("物品堆");
        this.appendValueInput("Enchantment").setCheck("enchantment").appendField("附魔类型");
        this.appendValueInput("EnchantLevel").setCheck("Number").appendField("等级");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(111);
        this.setTooltip("对指定的物品进行附魔，没有对等级的约束");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_remove_enchantment'] = {
    init: function () {
        this.appendDummyInput().appendField("清除物品堆上的附魔");
        this.appendValueInput("ItemStack").setCheck("itemstack").appendField("物品堆");
        this.appendValueInput("Enchantment").setCheck("enchantment").appendField("附魔类型");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(111);
        this.setTooltip("清除物品堆上某种类型的附魔");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }
};

Blockly.Blocks['enchantments_get_level'] = {
    init: function () {
        this.appendDummyInput().appendField("得到物品堆上附魔的等级");
        this.appendValueInput("ItemStack").setCheck("itemstack").appendField("物品堆");
        this.appendValueInput("Enchantment").setCheck("enchantment").appendField("附魔类型");
        this.setOutput(true, "Number");
        this.setColour(111);
        this.setTooltip("得到物品堆上附魔的等级");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/tutorial/97")
    }
};

Blockly.Blocks['enchantments_of_weapon'] = {
    init: function () {
        this.appendDummyInput().appendField("武器").appendField(new Blockly.FieldDropdown([["锋利", "DAMAGE_ALL"], ["亡灵杀手", "DAMAGE_UNDEAD"], ["节肢杀手", "DAMAGE_ARTHROPODS"], ["击退", "KNOCKBACK"], ["火焰附加", "FIRE_ASPECT"], ["抢夺", "LOOT_BONUS_MOBS"]]), "enchantments");
        this.setOutput(true, "enchantment");
        this.setColour(111);
        this.setTooltip("适用于武器的附魔种类");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_of_tool'] = {
    init: function () {
        this.appendDummyInput().appendField("工具").appendField(new Blockly.FieldDropdown([["效率", "DIG_SPEED"], ["精准采集", "SILK_TOUCH"], ["耐久", "DURABILITY"], ["时运", "LOOT_BONUS_BLOCKS"]]), "enchantments");
        this.setOutput(true, "enchantment");
        this.setColour(111);
        this.setTooltip("适用于工具的附魔种类");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_of_bow'] = {
    init: function () {
        this.appendDummyInput().appendField("弓").appendField(new Blockly.FieldDropdown([["力量", "ARROW_DAMAGE"], ["冲击", "ARROW_KNOCKBACK"], ["火矢", "ARROW_FIRE"], ["无限", "ARROW_INFINITE"]]), "enchantments");
        this.setOutput(true, "enchantment");
        this.setColour(111);
        this.setTooltip("适用于弓的附魔种类");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};

Blockly.Blocks['enchantments_of_fish'] = {
    init: function () {
        this.appendDummyInput().appendField("鱼竿").appendField(new Blockly.FieldDropdown([["海之眷顾", "LUCK"], ["饵钓", "LURE"]]), "enchantments");
        this.setOutput(true, "enchantment");
        this.setColour(111);
        this.setTooltip("适用于鱼竿的附魔种类");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/index.php?title=%E9%99%84%E9%AD%94&variant=zh#.E9.AD.94.E5.92.92")
    }
};
//end_items_yan

//drone start
Blockly.Blocks['drone_fast'] = {
    init: function () {
        this.appendDummyInput().appendField("无人机速度").appendField(new Blockly.FieldDropdown([["正常", "10"], ["快速", "1000"]]), "fast_value");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("调节无人机执行的速度");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_new'] = {
    init: function () {
        this.appendDummyInput().appendField("生成无人机");
        this.setOutput(true, "drone");
        this.setColour(135);
        this.setTooltip("生成一个新的无人机");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_new_location'] = {
    init: function () {
        this.appendDummyInput().appendField("生成无人机");
        this.appendValueInput("location").setCheck("location").appendField("在");
        this.setOutput(true);
        this.setColour(135);
        this.setTooltip("在某个位置生成无人机");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_new_directloc'] = {
    init: function () {
        this.appendDummyInput().appendField("生成无人机");
        this.appendValueInput("x").setCheck("Number").appendField("坐标").appendField("x");
        this.appendValueInput("y").setCheck("Number").appendField("坐标").appendField("y");
        this.appendValueInput("z").setCheck("Number").appendField("坐标").appendField("z");
        this.appendDummyInput().appendField("朝向").appendField(new Blockly.FieldDropdown([["东", "0"], ["南", "1"], ["西", "2"], ["北", "3"]]), "direction");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(135);
        this.setTooltip("在指定的坐标和朝向上生成无人机");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_move'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendDummyInput().appendField("向").appendField(new Blockly.FieldDropdown([["上", "up"], ["下", "down"], ["左", "left"], ["右", "right"], ["前", "fwd"], ["后", "back"]]), "direction");
        this.appendValueInput("num").setCheck("Number").appendField("移动");
        this.appendDummyInput().appendField("块");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("控制无人机的移动");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_turn'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendDummyInput().appendField("沿").appendField(new Blockly.FieldDropdown([["顺时针", "true"], ["逆时针", "false"]]), "direction");
        this.appendValueInput("num").setCheck("Number").appendField("转动");
        this.appendDummyInput().appendField("次");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("控制无人机转向");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_box'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("放块");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("在无人机所在的位置放置一个块");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_blocktype'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendValueInput("txt").setCheck("String").appendField("造英文字符");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("用块创建一个巨大的英文字符");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_blocktype2'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("fgBlock").setCheck(["blocks", "Number", "String"]).appendField("前景块");
        this.appendValueInput("bgBlock").setCheck(["blocks", "Number", "String"]).appendField("背景块");
        this.appendValueInput("txt").setCheck("String").appendField("造英文字符");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("用块创建一个巨大的英文字符");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_box_block'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["实心立方体", "box"], ["空心立方体", "box0"]]), "method").appendField("");
        this.appendValueInput("width").setCheck("Number").appendField("宽");
        this.appendValueInput("height").setCheck("Number").appendField("高");
        this.appendValueInput("length").setCheck("Number").appendField("长");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("无人机立方体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_cylinder'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["实心圆柱", "cylinder"], ["空心圆柱", "cylinder0"]]), "method");
        this.appendValueInput("radius").setCheck("Number").appendField("半径");
        this.appendValueInput("height").setCheck("Number").appendField("高度");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("建筑圆柱型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_prism'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["实心屋顶", "prism"], ["空心屋顶", "prism0"]]), "method");
        this.appendValueInput("width").setCheck("Number").appendField("宽");
        this.appendValueInput("length").setCheck("Number").appendField("长");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("建筑屋顶");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_sphere'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["实心球体", "sphere"], ["空心球体", "sphere0"]]), "method");
        this.appendValueInput("radius").setCheck("Number").appendField("半径");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("建筑球体");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_hemisphere'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendValueInput("block").setCheck(["blocks", "Number", "String"]).appendField("用块");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["实心半球", "hemisphere"], ["空心半球", "hemisphere0"]]), "method");
        this.appendValueInput("radius").setCheck("Number").appendField("半径");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["上半球", "'north'"], ["下半球", "'south'"]]), "northSouth");
        this.setInputsInline(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['drone_finished'] = {
    init: function () {
        this.appendValueInput("drone").setCheck("drone").appendField("无人机");
        this.appendDummyInput().appendField("建").appendField(new Blockly.FieldDropdown([["城堡", "castle"], ["小屋", "cottage"], ["要塞", "fort"], ["小村庄", "cottage_road"]]), "method");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(135);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
//drone end

//sys start
Blockly.Blocks['sys_getnmsclass'] = {
    init: function () {
        this.appendValueInput("classname").setCheck("String").appendField("得到NMS类").appendField("类名");
        this.setOutput(true);
        this.setColour(200);
        this.setTooltip(" ");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_js'] = {
    init: function () {
        this.appendDummyInput().appendField("js").appendField(new Blockly.FieldTextInput("    "), "js");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip("直接书写js代码");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_js_return'] = {
    init: function () {
        this.appendDummyInput().appendField("js").appendField(new Blockly.FieldTextInput("    "), "js");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setTooltip("直接书写js代码");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_changejs_office'] = {
    init: function () {
        this.appendValueInput("code").setCheck(null);
        this.appendDummyInput().appendField("js").appendField(new Blockly.FieldTextInput(""), "js");
        this.setOutput(true, null);
        this.setColour(200);
        this.setTooltip("js调用方法");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_changejs_statement_office'] = {
    init: function () {
        this.appendValueInput("code").setCheck(null);
        this.appendDummyInput().appendField("js").appendField(new Blockly.FieldTextInput(""), "js");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("js调用方法");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_change'] = {
    init: function () {
        this.appendValueInput("code").setCheck(null);
        this.setOutput(true, null);
        this.setColour(200);
        this.setTooltip("万用转接接口");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_typeof_office'] = {
    init: function () {
        var b = new Blockly.FieldDropdown([["数字型", "math"], ["逻辑型（真/假）", "logic"], ["字符串", "texts"],], function (c) {
            this.sourceBlock_.validator_("Blockly.Blocks." + c + ".HUE")
        });
        this.appendValueInput("VALUE").setCheck(null);
        this.appendDummyInput().appendField("的类型是").appendField(b, "TYPE");
        var a = this.getFieldValue("TYPE");
        this.validator_("Blockly.Blocks." + a + ".HUE");
        this.setOutput(true, "Boolean");
        this.setTooltip("判断数据类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, validator_: function (text) {
        //this.setColour(eval(text))
    }, mutationToDom: function (b) {
        var a = document.createElement("mutation");
        a.setAttribute("colour", this.getColour());
        return a
    }, domToMutation: function (a) {
        this.setColour(a.getAttribute("colour"))
    }
};

Blockly.Blocks['sys_number'] = {
    init: function () {
        this.appendValueInput("value").appendField("转为数字型");
        this.setOutput(true, "Number");
        this.setTooltip("转为数字型");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_string'] = {
    init: function () {
        this.appendValueInput("value").appendField("转为字符型");
        this.setOutput(true, "String");
        this.setTooltip("转为字符型");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_title'] = {
    init: function () {
        this.appendDummyInput().appendField("设置标题");
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendValueInput("fadeIn").setCheck("Number").appendField("渐入时长");
        this.appendValueInput("stay").setCheck("Number").appendField("停留时长");
        this.appendValueInput("fadeOut").setCheck("Number").appendField("渐出时长");
        this.appendValueInput("title").setCheck("String").appendField("主标题");
        this.appendValueInput("subtitle").setCheck("String").appendField("子标题");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("设置充满屏幕的标题");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_boolean'] = {
    init: function () {
        this.appendValueInput("value").appendField("转为布尔型");
        this.setOutput(true, "Boolean");
        this.setTooltip("转为布尔型");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_actionbar_office'] = {
    init: function () {
        this.appendValueInput("receiver").setCheck("player").appendField("在");
        this.appendValueInput("msg").setCheck("String").appendField("的操作栏显示");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("在玩家的操作栏显示");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_tab_title'] = {
    init: function () {
        this.appendDummyInput().appendField("设置Tab标题");
        this.appendValueInput("player").setCheck("player").appendField("玩家");
        this.appendValueInput("header").setCheck("String").appendField("顶部标题");
        this.appendValueInput("footer").setCheck("String").appendField("底部标题");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("设置按下Tab键后的标题");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_http'] = {
    init: function () {
        this.appendDummyInput().appendField("HTTP网络访问");
        this.appendDummyInput().appendField("请求方法：").appendField(new Blockly.FieldDropdown([["GET", "GET"], ["POST", "POST"]], function (a) {
            this.sourceBlock_.updateShape_(a)
        }), "method");
        this.appendValueInput("url").setCheck("String").appendField("请求地址");
        this.appendStatementInput("callback").appendField("响应处理");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("HTTP网络访问");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("method", this.getFieldValue("method"));
        return a
    }, domToMutation: function (a) {
        var b = a.getAttribute("method");
        this.updateShape_(b)
    }, updateShape_: function (b) {
        var a = this.getFieldValue("method");
        if (b != a) {
            if (b == "GET") {
                if(this.getInput("params")) {
                  this.removeInput("params");
                }
                if(this.getInput("contentTypeInput")) {
                  this.removeInput("contentTypeInput");
                }
                this.unplug(true, true)
            } else {
                this.unplug(true, true);
                if(this.getInput("callback")) {
                  this.removeInput("callback");
                }
                //this.removeInput("callback");
                this.appendValueInput("params").setCheck(["String", "map"]).appendField("请求参数");
                this.appendDummyInput("contentTypeInput").appendField("请求媒体类型：").appendField(new Blockly.FieldDropdown([["application/json", "application/json"], ["application/x-www-form-urlencoded", "application/x-www-form-urlencoded"]]), "contentType");
                this.appendStatementInput("callback").appendField("响应处理");
                this.setPreviousStatement(true)
            }
        }
    }
};

Blockly.Blocks['sys_http_responsecode'] = {
    init: function () {
        this.appendDummyInput().appendField("HTTP响应状态码");
        this.setOutput(true);
        this.setColour(200);
        this.setTooltip("HTTP响应状态码");
        this.setOutput(true, "Number");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, onchange: function () {
        var a = false;
        var b = this;
        do {
            if (b.type == "sys_http") {
                a = true;
                break
            }
            b = b.getSurroundParent()
        } while (b);
        if (a) {
            this.setWarningText(null)
        } else {
            this.setWarningText(Blockly.Msg.HTTP_WARNING)
        }
    }
};

Blockly.Blocks['sys_http_responsebody'] = {
    init: function () {
        this.appendDummyInput().appendField("HTTP响应内容");
        this.setOutput(true);
        this.setColour(200);
        this.setTooltip("HTTP响应内容");
        this.setOutput(true, "String");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, onchange: function () {
        var a = false;
        var b = this;
        do {
            if (b.type == "sys_http") {
                a = true;
                break
            }
            b = b.getSurroundParent()
        } while (b);
        if (a) {
            this.setWarningText(null)
        } else {
            this.setWarningText(Blockly.Msg.HTTP_WARNING)
        }
    }
};

Blockly.Blocks['sys_locationtojson'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck("location").appendField("位置转JSON");
        this.setInputsInline(true);
        this.setOutput(true, "String");
        this.setColour(200);
        this.setTooltip("把位置信息转成JSON格式");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_locationfromjson'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck("String").appendField("JSON转位置");
        this.setInputsInline(true);
        this.setOutput(true, "location");
        this.setColour(200);
        this.setTooltip("把JSON格式的信息转化成位置数据");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_json_parse'] = {
    init: function () {
        this.appendValueInput("content").setCheck("String").appendField("将JSON");
        this.appendDummyInput().appendField("解析为js对象");
        this.setOutput(true);
        this.setColour(200);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_interval'] = {
    init: function () {
        this.appendDummyInput().appendField("定时任务");
        this.appendValueInput("time").setCheck("Number").appendField("每隔");
        this.appendDummyInput().appendField("秒");
        this.appendStatementInput("statement").setCheck(null).appendField("重复执行");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("注册一个定时任务");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_clearIntervals'] = {
    init: function () {
        this.appendDummyInput().appendField("清除所有定时任务");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("清除你创建的定时任务");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_interval_return'] = {
    init: function () {
        this.appendDummyInput().appendField("定时任务");
        this.appendValueInput("time").setCheck("Number").appendField("每隔");
        this.appendDummyInput().appendField("秒");
        this.appendStatementInput("statement").setCheck(null).appendField("重复执行");
        this.setInputsInline(true);
        this.setColour(200);
        this.setOutput(true);
        this.setTooltip("注册一个定时任务");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_interval_clear'] = {
    init: function () {
        this.appendValueInput("interval").appendField("取消定时任务");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("取消单个的定时任务");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_timeout'] = {
    init: function () {
        this.appendDummyInput().appendField("延时任务");
        this.appendValueInput("time").setCheck("Number");
        this.appendDummyInput().appendField("秒后");
        this.appendStatementInput("statement").setCheck(null).appendField("执行一次");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(200);
        this.setTooltip("延时任务 在多少秒之后执行一次");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_timeout_return'] = {
    init: function () {
        this.appendDummyInput().appendField("延时任务");
        this.appendValueInput("number").setCheck("Number");
        this.appendDummyInput().appendField("秒后");
        this.appendStatementInput("NAME").setCheck(null).appendField("执行一次");
        this.setInputsInline(true);
        this.setOutput(true, "setTimeout");
        this.setColour(200);
        this.setTooltip("赋值性延时");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['event_timeout_clear'] = {
    init: function () {
        this.appendValueInput("timeout").setCheck("Timeout").appendField("取消延时任务");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("取消赋值延时任务");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_free_scoreboard'] = {
    init: function () {
        this.appendDummyInput().appendField("创建 Objective");
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板 ");
        this.appendValueInput("name").setCheck("String").appendField("名称");
        this.appendValueInput("type").setCheck("Criterias").appendField("规则");
        this.appendValueInput("displayname").setCheck("String").appendField("显示名");
        this.appendValueInput("displayslot").setCheck("DisplaySlot").appendField("位置");
        this.setOutput(true, "Objective");
        this.setColour(200);
        this.setTooltip("快速创建Objective");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_get_score'] = {
    init: function () {
        this.appendDummyInput().appendField("获取").appendField(new Blockly.FieldDropdown([["预设", "getMainScoreboard()"], ["新的", "getNewScoreboard()"]]), "option");
        this.appendDummyInput().appendField("服务器计分板");
        this.setOutput(true, "scoreboard");
        this.setInputsInline(true);
        this.setColour(200);
        this.setTooltip("计分板系列_获取总计分板");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_score_item'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["死亡数", "DEATHS "], ["血量", "HEALTH"], ["击杀玩家", "PLAYER_KILLS "], ["总击杀", "TOTAL_KILLS "], ["自由", "'dummy'"]]), "NAME");
        this.setOutput(true, "Criterias");
        this.setColour(225);
        this.setTooltip("枚举Objective标准计分项目");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_score_pos'] = {
    init: function () {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["游戏右侧", "SIDEBAR"], ["玩家列表", "PLAYER_LIST"], ["玩家名下", "BELOW_NAME"]]), "option");
        this.setOutput(true, "DisplaySlot");
        this.setColour(255);
        this.setTooltip("枚举计分板位置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_set_score'] = {
    init: function () {
        this.appendValueInput("objective").setCheck("Objective").appendField("Objective");
        this.appendValueInput("object").setCheck(null).appendField(" 设置");
        this.appendValueInput("score").setCheck("Number").appendField(" 的值 为");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("Objective设置分数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_clear_object'] = {
    init: function () {
        this.appendValueInput("objective").setCheck("Objective").appendField("清除 Objective");
        this.appendValueInput("entry").setCheck(null).appendField("中 对象");
        this.appendDummyInput().appendField(" 的值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("清除Objective中某对象的值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_getset'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["获得  玩家", "get"], ["设置  玩家", "set"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("player").setCheck("player").appendField(a, "OPTION1");
        this.appendDummyInput().appendField("的 计分板 ");
        this.setInputsInline(true);
        this.setOutput(true, "player");
        this.setColour(200);
        this.setTooltip("玩家计分板操作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option1");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a == "get") {
                if( this.getInput("scoreboard") ) {
                  this.removeInput("scoreboard");
                }
                this.unplug(true, true);
                this.setOutput(true);
                this.setPreviousStatement(false);
                this.setNextStatement(false)
            } else {
                if (a == "set") {
                    this.unplug(true, true);
                    this.setOutput(false);
                    this.setPreviousStatement(true);
                    this.setNextStatement(true);
                    this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("为")
                } else {
                    alert("ERROR,DUDE!option1 == " + a)
                }
            }
        }
    },
};

Blockly.Blocks['sys_scoreboard_clear_pos_object'] = {
    init: function () {
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板");
        this.appendValueInput("slot").setCheck("DisplaySlot").appendField("清空位置");
        this.appendDummyInput().appendField("上的Objective");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("计分板清空某位置的Objective");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_unregister_ob'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck(["Objective", "Team"]).appendField("注销 Objective/Team ");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("Objective Team 注销");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_interface_item'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["的 追踪的所有条目", "getEntries"], ["的 的项目队伍.", "getEntryTeam"], ["的 显示在DisplaySlot对应的Objective.", "getObjective1"], ["的 通过Objective名称得到对应的Objective", "getObjective2"], ["的 得到所有的Objective在该计分板中", "getObjectives"], ["的 通过Objective标准来得到对应的Objective.", "getObjectivesByCriteria"], ["的 获取计分板上某对象的分数    ", "getScores"], ["的 得到一个给定名称的Team在该计分板中.", "getTeam"], ["的 得到这个计分板中所有的Team", "getTeams"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("n").setCheck("scoreboard").appendField("得到  计分板");
        this.appendDummyInput().appendField(a, "OPTION1");
        this.setOutput(true, null);
        this.setInputsInline(true);
        this.setColour(200);
        this.setTooltip("关于ScoreBoard接口的获取项");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option1");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            this.unplug(true, true);
            this.setOutput(true);
            this.setPreviousStatement(false);
            this.setNextStatement(false);
            if (a == "getObjective1" || a == "getObjective2" || a == "getObjective3" || a == "getObjectivesByCriteria" || a == "getTeam" || a == "getEntryTeam" || a == "getScores") {
                this.setOutput(true, "Objective");
                if (this.getInput("null")) {
                  this.removeInput("null");
                }
                this.appendValueInput("null").appendField(" 值  ")
            } else {
                if (this.getInput("null")) {
                  this.removeInput("null");
                }
            }
            if (a == "getCriteria") {
                this.setOutput(true, "Criteria")
            } else {
                if (a == "getDisplayName" || a == "getName") {
                    this.setOutput(true, "String")
                } else {
                    if (a == "getEntries" || a == "getTeams") {
                        this.setOutput(true, "Array")
                    } else {
                        if (a == "getTeam" || a == "getEntryTeam") {
                            this.setOutput(true, "Team")
                        } else {
                            if (a == "getScores") {
                                this.setOutput(true, "Number")
                            }
                        }
                    }
                }
            }
        }
    },
};

Blockly.Blocks['sys_scoreboard_create'] = {
    init: function () {
        this.appendDummyInput().appendField("创建计分板 于").appendField(new Blockly.FieldDropdown([["游戏右侧", "SIDEBAR"], ["玩家列表", "PLAYER_LIST"], ["玩家名下", "BELOW_NAME"]]), "option1");
        this.appendValueInput("NAME").setCheck("String").appendField(" 显示");
        this.setInputsInline(true);
        this.setOutput(true, "scoreboard");
        this.setColour(195);
        this.setTooltip("制作 - 计分板");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_update'] = {
    init: function () {
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板");
        this.appendDummyInput().appendField("更新");
        this.appendValueInput("player").setCheck("player").appendField("设玩家");
        this.appendValueInput("value").setCheck("Number").appendField("的值为");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip("创建计分板更新");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_set'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("设置玩家");
        this.appendValueInput("scoreboard").setCheck("player").appendField("的计分板");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("为玩家设置新的计分板");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_create_rule_return'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["Objective", "registerNewObjective"], ["Team", "registerNewTeam"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板");
        this.appendDummyInput().appendField("注册一个").appendField(a, "OPTION1");
        this.appendValueInput("obj1").appendField(new Blockly.FieldDropdown([[" 规则   死亡数", "DEATHS"], [" 规则   血量", "HEALTH "], [" 规则   杀死玩家数", "PLAYER_KILLS"], [" 规则   总击杀", "TOTAL_KILLS"], [" 规则   自由 ", "'dummy'"]]), "d").setCheck("String").appendField(" 名称");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(200);
        this.setTooltip("计分板注册新目标（返回目标）");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option1");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a == "registerNewObjective") {
                if( this.getInput("team1") ) {
                  this.removeInput("team1");
                }
                //this.removeInput("team1");
                this.unplug(true, true);
                this.setOutput(true);
                this.appendValueInput("obj1").appendField(new Blockly.FieldDropdown([[" 类型   死亡数", "DEATHS"], [" 类型   血量", "HEALTH "], [" 类型   杀死玩家数", "PLAYER_KILLS"], [" 类型   总击杀", "TOTAL_KILLS"], [" 类型   自由 ", "'dummy'"]]), "d").setCheck("String").appendField(" 名称")
            } else {
                if (a == "registerNewTeam") {
                    if( this.getInput("obj1") ) {
                      this.removeInput("obj1");
                    }
                    //this.removeInput("obj1");
                    this.unplug(true, true);
                    this.setOutput(true);
                    this.appendValueInput("team1").setCheck("String").appendField(" 名称")
                }
            }
        }
    }
};

Blockly.Blocks['sys_scoreboard_method'] = {
    init: function () {
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["启动", "start"], ["停止", "stop"]]), "NAME");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip("创建计分板");
        this.setColour(200);
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_scoreboard_create_rule'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["Objective", "registerNewObjective"], ["Team", "registerNewTeam"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendValueInput("scoreboard").setCheck("scoreboard").appendField("计分板");
        this.appendDummyInput().appendField("注册一个").appendField(a, "OPTION1");
        this.appendValueInput("obj1").appendField(new Blockly.FieldDropdown([[" 规则   死亡数", "DEATHS"], [" 规则   血量", "HEALTH "], [" 规则   杀死玩家数", "PLAYER_KILLS"], [" 规则   总击杀", "TOTAL_KILLS"], [" 规则   自由 ", "'dummy'"]]), "d").setCheck("String").appendField(" 名称");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("计分板注册TEAM，OBJECTIVE");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option1");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a == "registerNewObjective") {
                if( this.getInput("team1") ) {
                  this.removeInput("team1");
                }
                //this.removeInput("team1");
                this.unplug(true, true);
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true);
                this.appendValueInput("obj1").appendField(new Blockly.FieldDropdown([[" 规则   死亡数", "DEATHS"], [" 规则   血量", "HEALTH "], [" 规则   杀死玩家数", "PLAYER_KILLS"], [" 规则   总击杀", "TOTAL_KILLS"], [" 规则   自由 ", "'dummy'"]]), "d").setCheck("String").appendField(" 名称")
            } else {
                if (a == "registerNewTeam") {
                    if( this.getInput("obj1") ) {
                      this.removeInput("obj1");
                    }
                    //this.removeInput("obj1");
                    this.unplug(true, true);
                    this.setOutput(false);
                    this.setPreviousStatement(true);
                    this.setNextStatement(true);
                    this.appendValueInput("team1").setCheck("String").appendField(" 名称")
                }
            }
        }
    }
};

Blockly.Blocks['sys_command_create_completion'] = {
    init: function () {
        this.appendValueInput("stringName").setCheck("String").appendField("创建命令");
        this.appendStatementInput("command").setCheck(null).appendField("触发时");
        this.appendStatementInput("tab").setCheck(null).appendField("尝试补全时");
        this.setInputsInline(true);
        this.setOutput(true, "Command");
        this.setColour(200);
        this.setTooltip("创建命令");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_parameter'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck(null).appendField("参数");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip("参数积木");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_append_player'] = {
    init: function () {
        this.appendDummyInput().appendField("执行命令的玩家");
        this.setOutput(true, "player");
        this.setColour(200);
        this.setTooltip("注册命令附加——获取执行命令的玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_append_command'] = {
    init: function () {
        this.appendDummyInput().appendField("命令前缀");
        this.setOutput(true, "String");
        this.setColour(200);
        this.setTooltip("注册命令附加-命令前缀");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_append_para_array'] = {
    init: function () {
        this.appendDummyInput().appendField("命令参数列表").appendField(new Blockly.FieldImage("http://www.baidu.com/img/icon/list3.png", 15, 15, "[]"));
        this.setOutput(true, "Array");
        this.setColour(200);
        this.setTooltip("注册命令附加");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_completion_array'] = {
    init: function () {
        this.appendValueInput("array").setCheck("Array").appendField("返回补全列表为");
        this.setPreviousStatement(true, null);
        this.setColour(200);
        this.setTooltip("注册命令附加");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_create'] = {
    init: function () {
        this.appendValueInput("command").setCheck("String").appendField("创建命令");
        this.appendStatementInput("value").setCheck(null).appendField("触发时");
        this.setInputsInline(true);
        this.setOutput(true, "Command");
        this.setColour(200);
        this.setTooltip("创建命令");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['sys_command_map'] = {
    init: function () {
        var a = new Blockly.FieldDropdown([["注册命令", "register"], ["通过名称得到命令", "getCommand"], ["通过玩家查找指定的命令并执行（Array）", "dispatch"], ["通过玩家查找指定的TAB补全器并执行(Array)", "tabComplete"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("命令映射").appendField(a, "OPTION1");
        this.appendValueInput("command").setCheck("Command").appendField(" 命令");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(200);
        this.setTooltip("命令映射操作");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option1", this.getFieldValue("OPTION1"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option1");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var b = this.getFieldValue("OPTION1");
        if (b != a) {
            if (a != "register") {
                if( this.getInput("command") ) {
                  this.removeInput("command");
                }
                //this.removeInput("command")
            }
            /*
            if (a != "register") {
                if( this.getInput("command") ) {
                  this.removeInput("command");
                }
                this.removeInput("command")
            }
            */
            if (a != "getCommand" || a != "dispatch" || a != "tabComplete") {
                if( this.getInput("text") ) {
                  this.removeInput("text");
                }
                //this.removeInput("text")
            }
            if (a != "dispatch" || a != "tabComplete") {
                if( this.getInput("player") ) {
                  this.removeInput("player");
                }
                //this.removeInput("player")
            }
            if (a == "getCommand") {
                this.unplug(true, true);
                this.setOutput(true);
                this.setPreviousStatement(false);
                this.setNextStatement(false);
                this.appendValueInput("text").setCheck("String").appendField("名称")
            } else {
                if (a == "register") {
                    this.unplug(true, true);
                    this.setOutput(true);
                    this.setPreviousStatement(false);
                    this.setNextStatement(false);
                    this.appendValueInput("command").setCheck("Command").appendField("命令")
                } else {
                    if (a == "clearCommands") {
                        this.unplug(true, true);
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true)
                    } else {
                        if (a == "dispatch") {
                            this.unplug(true, true);
                            this.setOutput(true);
                            this.setPreviousStatement(false);
                            this.setNextStatement(false);
                            this.appendValueInput("player").setCheck("player").appendField("命令");
                            this.appendValueInput("text").setCheck("String").appendField("命令内容")
                        } else {
                            if (a == "tabComplete") {
                                this.unplug(true, true);
                                this.setOutput(true);
                                this.setPreviousStatement(false);
                                this.setNextStatement(false);
                                this.appendValueInput("player").setCheck("player").appendField("命令");
                                this.appendValueInput("text").setCheck("String").appendField("命令内容")
                            } else {
                                alert("ERROR,DUDE!option1 == " + a)
                            }
                        }
                    }
                }
            }
        }
    },
};

Blockly.Blocks['sys_command_unregister'] = {
    init: function () {
        this.appendValueInput("command").setCheck("command").appendField("注销命令");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(200);
        this.setTooltip("注销命令");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

//sys end



//map start
Blockly.Blocks['sys_createMap'] = {
    init: function () {
        this.appendDummyInput().appendField("创建一个空Map");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour("#DF81CE");
        this.setTooltip("创建一个空Map，内存存储，临时存放数据");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};



Blockly.Blocks['sys_getvalue_from_map'] = {
    init: function () {
        this.appendDummyInput().appendField("取出Map");
        this.appendValueInput("VAR");
        this.appendValueInput("propertyName").setCheck("String").appendField("中");
        this.appendDummyInput().appendField("的值");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour("#DF81CE");
        this.setTooltip("取出Map中的属性值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
        this.contextMenuMsg_ = Blockly.Msg.VARIABLES_GET_CREATE_SET
    }
};

Blockly.Blocks['sys_setvalue_to_map'] = {
    init: function () {
        this.appendDummyInput().appendField("设置Map");
        this.appendValueInput("VAR");
        this.appendValueInput("propertyName").setCheck("String").appendField("中");
        this.appendDummyInput().appendField("的值");
        this.appendValueInput("valueName").appendField("等于");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour("#DF81CE");
        this.setTooltip("设置存储属性的值");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
        this.contextMenuMsg_ = Blockly.Msg.VARIABLES_SET_CREATE_GET
    }
};


Blockly.Blocks['sys_delkey_from_map'] = {
    init: function () {
        this.appendDummyInput().appendField("删除Map");
        this.appendValueInput("VAR");
        this.appendValueInput("propertyName").setCheck("String").appendField("中  键值（key）为");
        this.appendDummyInput().appendField("的记录");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour("#DF81CE");
        this.setTooltip("删除Map的记录");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
        this.contextMenuMsg_ = Blockly.Msg.VARIABLES_SET_CREATE_GET
    }
};

Blockly.Blocks['sys_map_count'] = {
    init: function () {
        this.appendValueInput("NAME").setCheck("Map").appendField("Map");
        this.appendDummyInput().appendField("的长度");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour("#DF81CE");
        this.setTooltip("返回map的长度");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki/")
    }
};

Blockly.Blocks['sys_getpersist_user'] = {
    init: function () {
        this.appendDummyInput().appendField("设变量").appendField(new Blockly.FieldVariable("store"), "VAR");
        this.appendDummyInput().appendField("为持久化Map");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour("#DF81CE");
        this.setTooltip("设变量等于持久化Map");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki");
        this.contextMenuMsg_ = Blockly.Msg.VARIABLES_SET_CREATE_GET
    }, getVars: function () {
        return [this.getFieldValue("VAR")]
    }, renameVar: function (b, a) {
        if (Blockly.Names.equals(b, this.getFieldValue("VAR"))) {
            this.setFieldValue(a, "VAR")
        }
    }, contextMenuType_: "variables_get", customContextMenu: Blockly.Blocks.variables_get.customContextMenu
};
Blockly.Blocks['sys_savepersist'] = {
    init: function () {
        this.appendDummyInput().appendField("保存持久化Map").appendField(new Blockly.FieldVariable("store"), "date");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour("#DF81CE");
        this.setTooltip("保存到硬盘上，频繁使用会出现性能问题");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
//map end


Blockly.Blocks['checkObjectEqual'] = {
    init: function () {
        this.appendDummyInput().appendField("对象");
        this.appendValueInput("A").setCheck(null);
        this.appendDummyInput().appendField("和");
        this.appendValueInput("B").setCheck(null);
        this.appendDummyInput().appendField("的值相等");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("比较对象是否相等 ");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};


Blockly.Blocks['entity_naturaldamage'] = {
    init: function () {
        this.appendValueInput("entity").setCheck("entity").appendField("对实体");
        this.appendValueInput("damage").setCheck("Number").appendField("造成");
        this.appendDummyInput().appendField("点自然伤害");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("对实体造成自然伤害");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")

    }
};

Blockly.Blocks['entity_DamageFromEntity'] = {
    init: function () {
        this.appendValueInput("damager").setCheck(["player", "entity"]).appendField("由实体");
        this.appendValueInput("victim").setCheck(["player", "entity"]).appendField("对实体");
        this.appendValueInput("damage").setCheck("Number").appendField("造成");
        this.appendDummyInput().appendField("点伤害");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(175);
        this.setTooltip("由实体对实体造成伤害");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};

Blockly.Blocks['isInstanceOf'] = {
    init: function () {
        this.appendValueInput("NAME").appendField("实体");
        this.appendDummyInput().appendField("是否是").appendField(new Blockly.FieldDropdown([["生物", "LivingEntity"], ["玩家", "Player"], ["可以被伤害", "Damageable"]]), "class");
        this.setInputsInline(true);
        this.setOutput(true, "Boolean");
        this.setColour(175);
        this.setTooltip("判断实体是否是生物，是否是玩家");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['inventoryTypes'] = {
    init: function () {
        this.appendDummyInput().appendField("物品栏类型").appendField(new Blockly.FieldDropdown([["铁砧", "ANVIL"], ["信标", "BEACON"], ["酿造", "BREWING"], ["箱子", "CHEST"], ["玩家合成", "CRAFTING"], ["创造(不可打开)", "CREATIVE"], ["发射器", "DISPENSER"], ["投掷器(不可打开)", "DROPPER"], ["附魔", "ENCHANTING"], ["末影箱", "ENDER_CHEST"], ["熔炉", "FURNACE"], ["漏斗", "HOPPER"], ["交易(不可打开)", "MERCHANT"], ["玩家", "PLAYER"], ["合成", "WORKBENCH"]]), "option");
        this.setOutput(true, "InventoryType");
        this.setColour(105);
        this.setTooltip("枚举物品栏类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};


Blockly.Blocks['items_inventory_clear'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField("");
        this.appendDummyInput().appendField("清除所有物品");
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(100);
        this.setTooltip("玩家清除所有物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/Minecraft_Wiki")
    }
};
Blockly.Blocks['item_inventory'] = {
    init: function () {
        this.appendValueInput("player").setCheck("player").appendField(new Blockly.FieldDropdown([["给予", "add"], ["删除", "remove"]]), "action").appendField("玩家");
        this.appendValueInput("items").setCheck("item").appendField("物品");
        this.appendValueInput("count").setCheck("Number");
        this.appendDummyInput().appendField("个");
        this.setInputsInline(true);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setColour(100);
        this.setTooltip("给与或删除玩家物品栏中的物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E7%89%A9%E5%93%81%E6%A0%8F")
    }
};



//0706
Blockly.Blocks['items_weapon'] = {
    init: function () {
        this.appendDummyInput().appendField("武器").appendField(new Blockly.FieldDropdown([["弓", "bow"], ["箭", "arrow"], ["木剑", "woodSword"], ["石剑", "stoneSword"], ["铁剑", "ironSword"], ["黄金剑", "goldSword"], ["钻石剑", "diamondSword"], ["鸡蛋", "egg"], ["雪球", "snowBall"], ["钓鱼竿", "fishingRod"], ["末影珍珠", "enderPortal"], ["打火石", "flintAndSteel"], ["火焰弹", "fireworkCharge"], ["岩浆桶", "lavaBucket"], ["桶", "bucket"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("武器");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E6%AD%A6%E5%99%A8")
    }
};
Blockly.Blocks['items_armor'] = {
    init: function () {
        this.appendDummyInput().appendField("盔甲").appendField(new Blockly.FieldDropdown([["盔甲架", "armorStand"], ["皮革头盔", "leatherHelmet"], ["皮革胸甲", "leatherChestplate"], ["皮革护腿", "leatherLeggings"], ["皮革靴子", "leatherBoots"], ["铁链头盔", "chainmailHelmet"], ["锁链胸甲", "chainmailChestplate"], ["锁链护腿", "chainmailLeggings"], ["锁链靴子", "chainmailBoots"], ["铁头盔", "ironHelmet"], ["铁胸甲", "ironChestplate"], ["铁护腿", "ironLeggings"], ["铁靴子", "ironBoots"], ["黄金头盔", "goldHelmet"], ["黄金胸甲", "goldChestplate"], ["黄金护腿", "goldLeggings"], ["黄金靴子", "goldBoots"], ["钻石头盔", "diamondHelmet"], ["钻石胸甲", "diamondChestplate"], ["钻石护腿", "diamondLeggings"], ["钻石靴子", "diamondBoots"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("盔甲");
        this.setHelpUrl("http://minecraft.gamepedia.com/Item#Tools")
    }
};
Blockly.Blocks['items_potion'] = {
    init: function () {
        this.appendDummyInput().appendField("酿制药水").appendField(new Blockly.FieldDropdown([["恶魂之泪", "ghastTear"], ["玻璃瓶", "glassBottle"], ["药水", "potion"], ["烈焰粉", "blazePowder"], ["萤石粉", "glowstoneDust"], ["酿造台", "brewingStand"], ["地狱疣", "netherWarts"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("酿制药水相关");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};
Blockly.Blocks['items_musicdiscs'] = {
    init: function () {
        this.appendDummyInput().appendField("唱片").appendField(new Blockly.FieldDropdown([["唱片机", "jukebox"], ["金唱片", "goldRecord"], ["绿唱片", "greenRecord"], ["唱片3", "record3"], ["唱片4", "record4"], ["唱片5", "record5"], ["唱片6", "record6"], ["唱片7", "record7"], ["唱片8", "record8"], ["唱片9", "record9"], ["唱片10", "record10"], ["唱片11", "record11"], ["唱片12", "record12"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("唱片");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};
Blockly.Blocks['items_architecture'] = {
    init: function () {
        this.appendDummyInput().appendField("建筑").appendField(new Blockly.FieldDropdown([["石头", "stone"], ["草地", "grass"], ["泥土", "dirt"], ["圆石", "cobblestone"], ["木头", "wood"], ["基石", "bedrock"], ["水", "water"], ["静态水", "stationaryWater"], ["岩浆", "lava"], ["静态岩浆", "stationaryLava"], ["沙", "sand"], ["沙砾", "gravel"], ["金矿石", "goldOre"], ["铁矿石", "ironOre"], ["煤矿石", "coalOre"], ["原木", "log"], ["青金石矿石", "lapisOre"], ["青金石块", "lapisBlock"], ["沙石", "sandstone"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("建筑物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};
Blockly.Blocks['items_decorate'] = {
    init: function () {
        this.appendDummyInput().appendField("装饰").appendField(new Blockly.FieldDropdown([["地毯", "carpet"], ["玻璃", "glass"], ["海绵", "sponge"], ["叶子", "leaves"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("装饰物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E8%8D%AF%E6%B0%B4")
    }
};

Blockly.Blocks['items_food'] = {
    init: function () {
        this.appendDummyInput().appendField("食物").appendField(new Blockly.FieldDropdown([["金苹果", "goldenApple"], ["苹果", "apple"], ["胡萝卜", "carrot"], ["金胡萝卜", "goldenCarrot"], ["南瓜派", "pumpkinPie"], ["生鱼肉", "rawFish"], ["熟鱼肉", "cookedFish"], ["蛋糕", "cake"], ["饼干", "cookie"], ["骨头", "bone"], ["白糖", "sugar"], ["甜瓜", "melon"], ["生牛肉", "rawBeef"], ["烤牛肉", "cookedBeef"], ["兔肉煲", "rabbitStew"], ["生鸡肉", "rawChicken"], ["熟鸡肉", "cookedChicken"], ["烤马铃薯", "bakedPotato"], ["马铃薯", "potato"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("食物");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E9%A3%9F%E7%89%A9")
    }
};
Blockly.Blocks['items_tool'] = {
    init: function () {
        this.appendDummyInput().appendField("工具").appendField(new Blockly.FieldDropdown([["钻石铲", "diamondSpade"], ["钻石斧", "diamondAxe"], ["钻石锄", "diamondHoe"], ["钻石镐", "diamondPickaxe"], ["黄金铲", "goldSpade"], ["黄金斧", "goldAxe"], ["黄金锄", "goldHoe"], ["黄金镐", "goldPickaxe"], ["铁铲", "ironSpade"], ["铁斧", "ironAxe"], ["铁锄", "ironHoe"], ["铁镐", "ironPickaxe"], ["石铲", "stoneSpade"], ["石斧", "stoneAxe"], ["石锄", "stoneHoe"], ["石镐", "stonePickaxe"], ["木铲", "woodSpade"], ["木斧", "woodAxe"], ["木锄", "woodHoe"], ["木镐", "woodPickaxe"], ["桶", "bucket"], ["水桶", "waterBucket"], ["岩浆桶", "lavaBucket"], ["剪刀", "shears"], ["打火石", "flintAndSteel"], ["钓鱼竿", "fishingRod"], ["胡萝卜钓竿", "carrotOnAStick"], ["地图", "map"], ["发射器", "dispenser"], ["指南针", "compass"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("工具");
        this.setHelpUrl("http://minecraft.gamepedia.com/Item#Tools")
    }
};

Blockly.Blocks['items_all'] = {
    init: function () {
        this.appendDummyInput().appendField("全部").appendField(new Blockly.FieldDropdown([["龙蛋", "dragonEgg"], ["空气", "air"], ["音符盒", "noteBlock"], ["基岩", "bedBlock"], ["充能铁轨", "poweredRail"], ["探测铁轨", "detectorRail"], ["粘性活塞", "pistonStickyBase"], ["蜘蛛丝", "web"], ["灌木", "longGrass"], ["枯死的灌木", "deadBush"], ["活塞", "pistonBase"], ["伸出的活塞臂", "pistonExtension"], ["羊毛", "wool"], ["被活塞移动的方块(36)", "pistonMovingPiece"], ["蒲公英", "yellowFlower"], ["玫瑰花", "redRose"], ["白蘑菇", "brownMushroom"], ["红蘑菇", "redMushroom"], ["金块", "goldBlock"], ["铁块", "ironBlock"], ["双石台阶", "doubleStep"], ["石台阶", "step"], ["砖块", "brick"],  ["书架", "bookshelf"], ["苔石", "mossyCobblestone"], ["黑曜石", "obsidian"], ["火把", "torch"], ["火", "fire"], ["刷怪箱", "mobSpawner"], ["橡木楼梯", "woodStairs"], ["箱子", "chest"], ["红石线", "redstoneWire"], ["钻石矿石", "diamondOre"], ["钻石块", "diamondBlock"], ["工作台", "workbench"], ["小麦", "crops"], ["耕地", "soil"], ["熔炉", "furnace"], ["燃烧的熔炉", "burningFurnace"], ["站立的告示牌", "signPost"], ["木门", "woodenDoor"], ["梯子", "ladder"], ["铁轨", "rails"], ["圆石楼梯", "cobblestoneStairs"], ["墙上的告示牌", "wallSign"], ["拉杆", "lever"], ["石质压力板", "stonePlate"], ["铁门", "ironDoorBlock"], ["木质压力板", "woodPlate"], ["红石矿石", "redstoneOre"], ["发光的红石矿石", "glowingRedstoneOre"], ["红石火把（未开启）", "redstoneTorchOff"], ["红石火把（已开启）", "redstoneTorchOn"], ["按钮", "stoneButton"], ["雪", "snow"], ["冰", "ice"], ["雪块", "snowBlock"], ["仙人掌", "cactus"], ["粘土块", "clay"], ["甘蔗", "sugarCaneBlock"], ["唱片机", "jukebox"], ["橡木栅栏", "fence"], ["南瓜", "pumpkin"], ["虚空架", "netherrack"], ["灵魂沙", "soulSand"], ["萤石", "glowstone"], ["下界传送门", "portal"], ["南瓜灯", "jackOLantern"], ["蛋糕 ", "cakeBlock"], ["红石中继器（未开启）", "diodeBlockOff"], ["红石中继器（已开启）", "diodeBlockOn"], ["白色染色玻璃", "stainedGlass"], ["活版门", "trapDoor"], ["石头怪物蛋", "monsterEggs"], ["石砖", "smoothBrick"], ["白蘑菇块", "hugeMushroom1"], ["红蘑菇快", "hugeMushroom2"], ["铁栅栏", "ironFence"], ["玻璃板", "thinGlass"], ["西瓜", "melonBlock"], ["南瓜梗", "pumpkinStem"], ["西瓜梗", "melonStem"], ["藤曼", "vine"], ["橡木栅栏门", "fenceGate"], ["砖楼梯", "brickStairs"], ["石砖楼梯", "smoothStairs"], ["菌丝", "mycel"], ["睡莲", "waterLily"], ["地狱砖块", "netherBrick"], ["地狱栅栏", "netherFence"], ["地狱砖楼梯", "netherBrickStairs"], ["附魔台", "enchantmentTable"], ["酿造台", "brewingStand"], ["炼药锅", "cauldron"], ["末地传送门", "enderPortal"], ["末影传送门框架", "enderPortalFrame"], ["末地石", "enderStone"], ["红石灯（未开启）", "redstoneLampOff"], ["红石灯（已开启）", "redstoneLampOn"], ["双木台阶", "woodDoubleStep"], ["橡木台阶", "woodStep"], ["可可果", "cocoa"], ["沙石楼梯", "sandstoneStairs"], ["绿宝石矿石", "emeraldOre"], ["末影箱", "enderChest"], ["绊线钩", "tripwireHook"], ["绊线", "tripwire"], ["绿宝石块", "emeraldBlock"], ["云杉木楼梯", "spruceWoodStairs"], ["桦木楼梯", "birchWoodStairs"], ["丛林木楼梯", "jungleWoodStairs"], ["命令方块", "command"], ["信标", "beacon"], ["原石墙", "cobbleWall"], ["花盆", "flowerPot"], ["胡萝卜", "carrot"], ["马铃薯", "potato"], ["按钮", "woodButton"], ["头颅", "skullItem"], ["铁砧", "anvil"], ["陷阱箱", "trappedChest"], ["侧重压力板(轻质)", "goldPlate"], ["侧重压力板(重质)", "ironPlate"], ["红石比较器（未开启）", "redstoneComparatorOff"], ["红石比较器（已开启）", "redstoneComparatorOn"], ["阳光传感器", "daylightDetector"], ["红石块", "redstoneBlock"], ["下界石英矿石", "quartzOre"], ["漏斗", "hopper"], ["石英块", "quartzBlock"], ["石英楼梯", "quartzStairs"], ["激活铁轨", "activatorRail"], ["投掷器", "dropper"], ["白色染色粘土", "stainedClay"], ["白色染色玻璃板", "stainedGlassPane"], ["白色染色玻璃板", "leaves2"], ["金合欢木", "log2"], ["金合欢楼梯", "acaciaStairs"], ["深色橡木楼梯", "darkOakStairs"], ["粘液块", "slimeBlock"], ["屏障", "barrier"], ["铁活版门", "ironTrapdoor"], ["海晶石", "prismarine"], ["海晶灯", "seaLantern"], ["干草块", "hayBlock"], ["硬化粘土", "hardClay"], ["煤炭块", "coalBlock"], ["浮冰", "packedIce"], ["向日葵", "doublePlant"], ["站立的旗帜", "standingBanner"], ["墙上的旗帜", "wallBanner"], ["反向阳光传感器", "daylightDetectorInverted"], ["红沙石", "redSandstone"], ["红沙楼梯", "redSandstoneStairs"], ["双红沙石台阶", "doubleStoneSlab2"], ["红沙石台阶", "stoneSlab2"], ["云杉木栅栏门", "spruceFenceGate"], ["白桦木栅栏门", "birchFenceGate"], ["丛林木栅栏门", "jungleFenceGate"], ["深色木栅栏", "darkOakFenceGate"], ["金合欢木栅栏", "acaciaFenceGate"], ["云杉木栅栏", "spruceFence"], ["白桦木栅栏", "birchFence"], ["丛林木栅栏", "jungleFence"], ["深色橡木栅栏", "darkOakFence"], ["金合欢栅栏", "acaciaFence"], ["云杉木门", "spruceDoor"], ["白桦木门", "birchDoor"], ["丛林木门", "jungleDoor"], ["金合欢木门", "acaciaDoor"], ["深色橡木门", "darkOakDoor"], ["铁锹", "ironSpade"], ["铁镐", "ironPickaxe"], ["铁斧", "ironAxe"], ["打火石", "flintAndSteel"], ["苹果", "apple"], ["弓", "bow"], ["箭头", "arrow"], ["煤炭", "coal"], ["钻石", "diamond"], ["铁锭", "ironIngot"], ["金锭", "goldIngot"], ["木棍", "stick"], ["碗", "bowl"], ["蘑菇煲", "mushroomSoup"], ["金剑", "goldSword"], ["金铲子", "goldSpade"], ["金稿子", "goldPickaxe"], ["金斧头", "goldAxe"], ["线", "string"], ["羽毛", "feather"], ["火药", "sulphur"], ["木锄头", "woodHoe"], ["石锄头", "stoneHoe"], ["铁锄头", "ironHoe"], ["钻石锄头", "diamondHoe"], ["黄金锄头", "goldHoe"], ["种子", "seeds"], ["小麦", "wheat"], ["面包", "bread"], ["燧石", "flint"], ["猪肉", "pork"], ["熟猪排", "grilledPork"], ["画", "painting"], ["金苹果", "goldenApple"], ["告示牌", "sign"], ["橡木门", "woodDoor"], ["桶", "bucket"], ["水桶", "waterBucket"], ["岩浆桶", "lavaBucket"], ["矿车", "minecart"], ["马鞍", "saddle"], ["铁门", "ironDoor"], ["红石", "redstone"], ["雪球", "snowBall"], ["船", "boat"], ["皮革", "leather"], ["牛奶", "milkBucket"], ["红砖", "clayBrick"], ["粘土", "clayBall"], ["甘蔗", "sugarCane"], ["纸", "paper"], ["书", "book"], ["粘液球", "slimeBall"], ["运输矿车", "storageMinecart"], ["动力矿车", "poweredMinecart"], ["鸡蛋", "egg"], ["指南针", "compass"], ["钓鱼竿", "fishingRod"], ["钟", "watch"], ["萤石粉", "glowstoneDust"], ["生鱼", "rawFish"], ["熟鱼", "cookedFish"], ["墨囊", "inkSack"], ["骨头", "bone"], ["糖", "sugar"], ["蛋糕", "cake"], ["床", "bed"], ["红石中继器", "diode"], ["曲奇", "cookie"], ["地图", "map"], ["剪刀", "shears"], ["西瓜", "melon"], ["南瓜种子", "pumpkinSeeds"], ["西瓜种子", "melonSeeds"], ["生牛肉", "rawBeef"], ["牛排", "cookedBeef"], ["生鸡肉", "rawChicken"], ["熟鸡肉", "cookedChicken"], ["腐肉", "rottenFlesh"], ["末影珍珠", "enderPearl"], ["烈焰棒", "blazeRod"], ["恶魂之泪", "ghastTear"], ["金粒", "goldNugget"], ["地狱疣种植方块", "netherStalk"], ["水瓶", "potion"], ["玻璃瓶", "glassBottle"], ["蜘蛛眼", "spiderEye"], ["发酵蛛眼", "fermentedSpiderEye"], ["烈焰粉", "blazePowder"], ["岩浆膏", "magmaCream"], ["炼药锅", "cauldronItem"], ["末影之眼", "eyeOfEnder"], ["闪烁的西瓜", "speckledMelon"], ["生成蛋", "monsterEgg"], ["附魔瓶", "expBottle"], ["火焰弹", "fireball"], ["书与笔", "bookAndQuill"], ["成书", "writtenBook"], ["绿宝石", "emerald"], ["物品展示框", "itemFrame"], ["烤土豆", "bakedPotato"], ["毒马铃薯", "poisonousPotato"], ["空地图", "emptyMap"], ["金萝卜", "goldenCarrot"], ["萝卜钓竿", "carrotStick"], ["下界之星", "netherStar"], ["南瓜派", "pumpkinPie"], ["烟花火箭", "firework"], ["烟火之星", "fireworkCharge"], ["附魔书", "enchantedBook"], ["红石比较器", "redstoneComparator"], ["下界石英", "quartz"],  ["漏斗矿车", "hopperMinecart"], ["海晶碎片", "prismarineShard"], ["海晶沙粒", "prismarineCrystals"], ["生兔肉", "rabbit"], ["兔子肉", "cookedRabbit"], ["兔肉堡", "rabbitStew"], ["兔子脚", "rabbitFoot"], ["兔子皮", "rabbitHide"], ["盔甲架", "armorStand"], ["铁马铠", "ironBarding"], ["金马铠", "goldBarding"], ["钻石马铠", "diamondBarding"], ["缰绳", "leash"], ["命名牌", "nameTag"], ["命令方块矿车", "commandMinecart"], ["生羊肉", "mutton"], ["熟羊肉", "cookedMutton"], ["黑色旗帜", "banner"]]), "item");
        this.setOutput(true, "item");
        this.setColour(100);
        this.setTooltip("其他物品");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/%E7%89%A9%E5%93%81")
    }
};

Blockly.Blocks['worldTypes'] = {
    init: function () {
        this.appendDummyInput().appendField("世界类型").appendField(new Blockly.FieldDropdown([["普通", "NORMAL"], ["平坦", "FLAT"], ["大型生物群系", "LARGE_BIOMES"], ["巨大化", "AMPLIFIED"], ["自定义", "CUSTOMIZED"]]), "t");
        this.setOutput(true, "WorldType");
        this.setColour(355);
        this.setTooltip("枚举世界类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['environmentTypes'] = {
    init: function () {
        this.appendDummyInput().appendField("世界环境").appendField(new Blockly.FieldDropdown([["主世界", "NORMAL"], ["地狱", "NETHER"], ["末地", "THE_END"]]), "e");
        this.setOutput(true, "World.Environment");
        this.setColour(355);
        this.setTooltip("枚举世界环境");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['createNewWorld'] = {
    init: function () {
        this.appendDummyInput().appendField("创建世界");
        this.appendValueInput("wn").setCheck("String").appendField("世界名");
        this.appendValueInput("b").setCheck("Boolean").appendField("是否生成建筑");
        this.appendValueInput("wt").setCheck("WorldType").appendField("世界类型");
        this.appendValueInput("ws").setCheck("Number").appendField("世界种子");
        this.appendValueInput("we").setCheck("World.Environment").appendField("世界环境");
        this.setOutput(true, "World");
        this.setColour(355);
        this.setTooltip("创建世界-整合");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['difficultyTypes'] = {
    init: function () {
        this.appendDummyInput().appendField("难度").appendField(new Blockly.FieldDropdown([["和平", "PEACEFUL"], ["简单", "EASY"], ["普通", "NORMAL"], ["困难", "HARD"]]), "d");
        this.setOutput(true, "Difficulty");
        this.setColour(355);
        this.setTooltip("枚举难度");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['setWorldProperty'] = {
    init: function () {
        this.appendValueInput("name").setCheck("World").appendField("设置 世界");
        this.appendValueInput("type").setCheck(null).appendField(new Blockly.FieldDropdown([["难度", "Fd"], ["是否允许pvp", "Fp"], ["出生点区块是否加载", "Fksm"], ["出生点", "Fsl"], ["尝试生成动物的时间【刻】", "Ftas"], ["尝试生成怪物的时间【刻】", "Ftms"], ["最大怪物数量", "Fsml"], ["最大动物数量", "Fsal"], ["最大水生动物数量", "Fwsal"]]), "f").appendField("为");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(355);
        this.setTooltip("世界设置");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['createTheWorld'] = {
    init: function () {
        this.appendValueInput("cr").setCheck("WorldCreator").appendField("创建世界 世界创建器");
        this.setInputsInline(true);
        this.setOutput(true, "World");
        this.setColour(355);
        this.setTooltip("创建世界");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['unloadWorld'] = {
    init: function () {
        this.appendValueInput("world").setCheck(["String", "World"]).appendField("删除世界");
        this.appendValueInput("b").setCheck("Boolean").appendField("是否创建备份");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(355);
        this.setTooltip("删除指定世界");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['worldArrays'] = {
    init: function () {
        this.appendDummyInput().appendField("在线世界列表");
        this.setOutput(true, "Array");
        this.setColour(355);
        this.setTooltip("在线世界列表");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['getSpawnLocation'] = {
    init: function () {
        this.appendValueInput("player").setCheck(["player", "World"]).appendField("获得出生点");
        this.setInputsInline(true);
        this.setOutput(true, "location");
        this.setColour(355);
        this.setTooltip("获得出生点");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['getWorldByName'] = {
    init: function () {
        this.appendValueInput("get").setCheck("String").appendField("获得世界 世界名");
        this.setInputsInline(true);
        this.setOutput(true, "World");
        this.setColour(355);
        this.setTooltip("获得世界");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['worlds_settingWorldProperty'] = {
    init: function () {
        this.appendDummyInput().appendField("获得");
        this.appendValueInput("w").setCheck("World").appendField("世界");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["名字", "getName"], ["是否允许pvp", "getPVP"], ["出生点", "getSpawnLocation"], ["难度", "getDifficulty"], ["世界环境", "getEnvironment"], ["世界种子", "getSeed"], ["世界类型", "getWorldType"], ["区块生成器", "getGenerator"], ["最大高度", "getMaxHeight"], ["海平面高度", "getSeaLevel"], ["出生点区块是否加载", "getKeepSpawnInMemory"], ["尝试生成动物的时间【刻】", "getTicksPerAnimalSpawns"], ["尝试生成怪物的时间【刻】", "getTicksPerMonsterSpawns"], ["最大怪物数量", "getMonsterSpawnLimit"], ["最大动物数量", "getAnimalSpawnLimit"], ["最大水生动物数量", "getWaterAnimalSpawnLimit"], ["UUID", "getUID"]]), "t");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(355);
        this.setTooltip("设置世界属性");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['block_method'] = {
    init: function () {
        this.appendValueInput("block").setCheck("block").appendField("块");
        var a = new Blockly.FieldDropdown([["的 ID", "getTypeId_no_no_Number"], ["的 附加值", "getData_no_no_Number"], ["的 位置", "getLocation_no_no_location"], ["的 状态", "getState_no_no_blockstate"], ["的 温度", "getTemperature_no_no_Number"]], function (b) {
            this.sourceBlock_.updateShape_(b)
        });
        this.appendDummyInput().appendField("").appendField(a, "OPTION");
        this.setInputsInline(true);
        this.setOutput(true);
        this.setColour(330);
        this.setTooltip("块的相关函数");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }, mutationToDom: function () {
        var a = document.createElement("mutation");
        a.setAttribute("option", this.getFieldValue("OPTION"));
        return a
    }, domToMutation: function (b) {
        var a = b.getAttribute("option");
        this.updateShape_(a)
    }, updateShape_: function (a) {
        var c = this.getFieldValue("OPTION");
        var b = a.split("_");
        if (b[1] == "input") {
            this.unplug(true, true);
            if (this.getInput("VALUE") == null) {
                this.appendValueInput("VALUE").setCheck(b[2])
            } else {
                this.getInput("VALUE").setCheck(b[2])
            }
            if (b[3] == "no") {
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true)
            } else {
                this.setOutput(true, b[3])
            }
        } else {
            if(this.getInput("VALUE")) {
              this.removeInput("VALUE");
            }
            this.unplug(true, true);
            if (b[3] == "no") {
                this.setOutput(false);
                this.setPreviousStatement(true);
                this.setNextStatement(true)
            } else {
                this.setOutput(true, b[3])
            }
        }
    }
};

//0710
Blockly.Blocks['event_player_itemconsume_item'] = {
    init: function () {
        this.appendDummyInput().appendField("消费的物品堆");
        this.setOutput(true, "itemstack");
        this.setColour(210);
        this.setTooltip("消费的物品堆");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }, onchange: function (b) {
        var a = false;
        var c = this;
        do {
            if (c.getInput("eventType") != null) {
                try {
                    if (this.EVENT_TYPES.indexOf(c.inputList[0].connection.targetBlock().getFieldValue("event_type")) != -1) {
                        a = true;
                        break
                    }
                } catch (b) {
                }
            }
            c = c.getSurroundParent()
        } while (c);
        if (a) {
            this.setWarningText(null)
        } else {
            this.setWarningText(Blockly.Msg.EVENT_PLAYER_ITEMCONSUME_WARNING)
        }
    }, EVENT_TYPES: ["playerItemConsume"]
};

Blockly.Blocks['createPotionEffect'] = {
    init: function () {
        this.appendDummyInput().appendField("创建药水效果");
        this.appendValueInput("type").appendField("类型");
        this.appendValueInput("duration").setCheck("Number").appendField("持续时间(秒)");
        this.appendValueInput("amplifier").setCheck("Number").appendField("效果等级");
        this.appendValueInput("ambient").setCheck("Boolean").appendField("是否有粒子");
        this.setInputsInline(false);
        this.setOutput(true, "PotionEffect");
        this.setColour(100);
        this.setTooltip("创建药水效果");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['items_type'] = {
    init: function () {
        this.appendValueInput("item").setCheck("item");
        this.appendDummyInput().appendField("类型");
        this.setOutput(true, "String");
        this.setColour(100);
        this.setTooltip("得到物品的类型");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};



Blockly.Blocks['items_addtinyshapedrecipe_itemstack_office'] = {
    init: function () {
        this.appendDummyInput().appendField("添加指定合成配方");
        this.appendValueInput("recipe_a").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVtAWEDS0N5Cam8HAAAAI0lEQVQI12OAANHAUNEABqmJjAICyCREHEWNgCBQHE6SoQYAnGEKscD23eYAAAAASUVORK5CYII=", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_b").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIklEQVQI12OAANHAUNEABgHBlQICyCREHE0NI1AcTpKuBgC7VwsLeD0hEwAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_c").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIUlEQVQI12OAANHAUNEABgFBRqkJyCREHF2NgAAySaoaAJeHCrEEjyySAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_d").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAJUlEQVQI12OAANHAUNEABgFBRgEBZBIijqJGaiJQHE7C1RBvDgBiKQqxlKzE2wAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_e").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAJElEQVQI12OAANHAUNEABgFBRgEBZBIijqZmJUgWQULEiTcHAHR3CwvAs0tkAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_f").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAI0lEQVQI12OAANHAUNEABgFBRgEBZBIijq5GagIyCREn3hwAXU8KsSDkjMkAAAAASUVORK5CYII=", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_g").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAI0lEQVQI12OAANHAUNEABgFBRgEBZBIiTrIaqYlAcTiJpgYAJ/EKsYu7KwsAAAAASUVORK5CYII=", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_h").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIklEQVQI12OAANHAUNEABgFBRgEBZBIiToaalUBxOImqBgAtlwsLWinrewAAAABJRU5ErkJggg==", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_i").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField(new Blockly.FieldImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATAgMAAAAPPt5fAAAACVBMVEVbpVszMzPS0N5YtFlGAAAAIUlEQVQI12OAANHAUNEABgFBRgEBZBIiTo4aqQnIJLIaACMXCrHdWNJjAAAAAElFTkSuQmCC", 16, 16, "*")).appendField("物品(堆)");
        this.appendValueInput("recipe_out").setCheck("itemstack").setAlign(Blockly.ALIGN_RIGHT).appendField("合成的物品(堆)");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip("");
        this.setHelpUrl("http://minecraft-zh.gamepedia.com/")
    }
};

Blockly.Blocks['removeSpecialAmountInItemInventory'] = {
  init: function () {
    this.appendValueInput("inv").setCheck("inventory");
    this.appendValueInput("num").setCheck("Number").appendField("移除");
    this.appendValueInput("type").setCheck("Material").appendField("份");
    this.appendValueInput("byte").setCheck("Number").appendField("附加值");
    this.appendValueInput("num2").setCheck("Number").appendField("物品栏最大槽位");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(100);
    this.setTooltip("移除物品栏指定的量");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['checkWhetherExistSeveralMaterials'] = {
  init: function () {
    this.appendValueInput("inventory").setCheck("inventory");
    this.appendValueInput("number").setCheck("Number").appendField("是否存在");
    this.appendValueInput("type").setCheck("Material").appendField("份");
    this.appendValueInput("byte").setCheck("Number").appendField("附加值");
    this.setInputsInline(true);
    this.setOutput(true);
    this.setColour(100);
    this.setTooltip("检查物品栏是否存在几份的特定的材质（物品栏中与配合移除一定量一起进行使用）");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['getTargetMaterialAmount'] = {
  init: function () {
    this.appendValueInput("inv").setCheck("inventory");
    this.appendValueInput("NAME").setCheck("Material").appendField("中材质为");
    this.appendDummyInput().appendField("的份数");
    this.setInputsInline(true);
    this.setOutput(true, "Number");
    this.setColour(100);
    this.setTooltip("获取物品栏中某种材质的数量");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['modifyTemporaryVariable'] = {
  init: function () {
    this.appendValueInput("value").appendField("修改局部变量").appendField(new Blockly.FieldVariable("item"), "VAR").appendField("等于");
    this.setInputsInline(false);
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour(200);
    this.setTooltip("修改局部变量值");
    this.setHelpUrl("http://www.helloworldroom.com");
    this.contextMenuMsg_ = Blockly.Msg.VARIABLES_SET_CREATE_GET
  }, getVars: function () {
    return [this.getFieldValue("VAR")]
  }, renameVar: function (b, a) {
    if (Blockly.Names.equals(b, this.getFieldValue("VAR"))) {
      this.setFieldValue(a, "VAR")
    }
  }, contextMenuType_: "variables_get", customContextMenu: Blockly.Blocks.variables_get.customContextMenu
};

Blockly.Blocks['createTemporaryVariable'] = {
  init: function () {
    this.appendValueInput("value").appendField("设置局部变量").appendField(new Blockly.FieldVariable("item"), "VAR").appendField("等于");
    this.setInputsInline(false);
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour("200");
    this.setTooltip("设置局部变量");
    this.setHelpUrl("http://www.helloworldroom.com");
    this.contextMenuMsg_ = Blockly.Msg.VARIABLES_SET_CREATE_GET
  }, getVars: function () {
    return [this.getFieldValue("VAR")]
  }, renameVar: function (b, a) {
    if (Blockly.Names.equals(b, this.getFieldValue("VAR"))) {
      this.setFieldValue(a, "VAR")
    }
  }, contextMenuType_: "variables_get", customContextMenu: Blockly.Blocks.variables_get.customContextMenu
};

Blockly.Blocks['entitys_method'] = {
  init: function () {
    this.appendValueInput("entity").setCheck("entity").appendField("实体");
    this.appendDummyInput().appendField("的").appendField(new Blockly.FieldDropdown([["位置", "getLocation"], ["类型", "getType"]]), "method");
    this.setOutput(true, ["location", "entityType"]);
    this.setColour(175);
    this.setTooltip("得到实体的相关属性");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['entitys_method_loc'] = {
  init: function () {
    this.appendValueInput("LivingEntity").setCheck(["entity", "LivingEntity"]).appendField("");
    this.appendDummyInput().appendField("的位置");
    this.setOutput(true, "location");
    this.setColour(175);
    this.setTooltip("实体的地址");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['entitys_method_type'] = {
  init: function () {
    this.appendValueInput("LivingEntity").setCheck(["entity", "LivingEntity"]).appendField("");
    this.appendDummyInput().appendField("的类型");
    this.setOutput(true, "entityType");
    this.setColour(175);
    this.setTooltip("实体的类型");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['getOrSetItemStackMetadata'] = {
  init: function () {
    var a = new Blockly.FieldDropdown([["获得  物品堆", "get"], ["设置  物品堆", "set"]], function (b) {
      this.sourceBlock_.updateShape_(b)
    });
    this.appendValueInput("itemstack").setCheck("itemstack").appendField(a, "OPTION1");
    this.appendDummyInput().appendField("的 元数据  ");
    this.setInputsInline(true);
    this.setOutput(true, "itemMeta");
    this.setColour(100);
    this.setTooltip("元数据操作");
    this.setHelpUrl("https://docs.windit.net/Chinese_BukkitAPI/")
  }, mutationToDom: function () {
    var a = document.createElement("mutation");
    a.setAttribute("option1", this.getFieldValue("OPTION1"));
    return a
  }, domToMutation: function (b) {
    var a = b.getAttribute("option1");
    this.updateShape_(a)
  }, updateShape_: function (a) {
    var b = this.getFieldValue("OPTION1");
    if (b != a) {
      if (a == "get") {
        if(this.getInput("itemMeta")) {
          this.removeInput("itemMeta");
        }
        //this.removeInput("itemMeta");
        this.unplug(true, true);
        this.setOutput(true);
        this.setPreviousStatement(false);
        this.setNextStatement(false)
      } else {
        if (a == "set") {
          this.unplug(true, true);
          this.setOutput(false);
          this.setPreviousStatement(true);
          this.setNextStatement(true);
          this.appendValueInput("itemMeta").setCheck("itemMeta").appendField("为")
        } else {
          alert("ERROR,DUDE!option1 == " + a)
        }
      }
    }
  }
};

Blockly.Blocks['items_bookItemMetaCheckProperty'] = {
  init: function () {
    this.appendValueInput("item").setCheck("itemMeta").appendField("书（元数据）");
    this.appendDummyInput().appendField("是否存在").appendField(new Blockly.FieldDropdown([["作者", "hasAuthor"], ["页面", "hasPages"], ["标题", "hasTitle"]]), "OPTION1");
    this.setInputsInline(true);
    this.setOutput(true, "Boolean");
    this.setColour(100);
    this.setTooltip("书是否存在项");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_bookitemMetaOperator'] = {
  init: function () {
    var a = new Blockly.FieldDropdown([["获取作者", "getAuthor"], ["根据页获取内容", "getPage"], ["获取页数", "getPageCount"], ["获取书的全部页面列表", "getPages"], ["获取标题", "getTitle"], ["设置作者", "setAuthor"], ["根据页设置内容", "setPage"], ["设置书的全面页面列表", "setPages"], ["设置标题", "setTitle"]], function (b) {
      this.sourceBlock_.updateShape_(b)
    });
    this.appendValueInput("itemMeta").setCheck("itemMeta").appendField("书（元数据）");
    this.appendDummyInput().appendField(a, "OPTION1");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(100);
    this.setTooltip("对书本的元数据进行操作");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }, mutationToDom: function () {
    var a = document.createElement("mutation");
    a.setAttribute("option1", this.getFieldValue("OPTION1"));
    return a
  }, domToMutation: function (b) {
    var a = b.getAttribute("option1");
    this.updateShape_(a)
  }, updateShape_: function (a) {
    var b = this.getFieldValue("OPTION1");
    if (b != a) {
      if (a != "addPage") {
        if ( this.getInput("pagetext") ) {
          this.removeInput("pagetext");
        }
      }
      if (a != "setAuthor" || a != "setTitle") {
        if ( this.getInput("text") ) {
          this.removeInput("text");
        }
      }
      if (a != "setGeneration") {
        if ( this.getInput("Generation") ) {
          this.removeInput("Generation");
        }
      }
      if (a != "setPage") {
        if ( this.getInput("pagecount") ) {
          this.removeInput("pagecount");
        }
        if ( this.getInput("text") ) {
          this.removeInput("text");
        }
      }
      if (a != "setPages") {
        if ( this.getInput("array") ) {
          this.removeInput("array");
        }
      }
      if (a != "setGeneration") {
        if ( this.getInput("Generation") ) {
          this.removeInput("Generation")
        }
      }
      if (a != "getPage") {
        if ( this.getInput("pagecount") ) {
          this.removeInput("pagecount")
        }
      }
      if (a == "addPage") {
        this.unplug(true, true);
        this.setOutput(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.appendValueInput("pagetext").setCheck("String").appendField("内容文本")
      } else {
        if (a == "getAuthor" || a == "getTitle") {
          this.unplug(true, true);
          this.setPreviousStatement(false);
          this.setNextStatement(false);
          this.setOutput(true, "String")
        } else {
          if (a == "getGeneration") {
            this.unplug(true, true);
            this.setPreviousStatement(false);
            this.setNextStatement(false);
            this.setOutput(true, "Generation")
          } else {
            if (a == "getPage") {
              this.unplug(true, true);
              this.setPreviousStatement(false);
              this.setNextStatement(false);
              this.setOutput(true, "String");
              this.appendValueInput("pagecount").setCheck("Number").appendField("页数")
            } else {
              if (a == "getPageCount") {
                this.unplug(true, true);
                this.setPreviousStatement(false);
                this.setNextStatement(false);
                this.setOutput(true, "Number")
              } else {
                if (a == "getPages") {
                  this.unplug(true, true);
                  this.setPreviousStatement(false);
                  this.setNextStatement(false);
                  this.setOutput(true, "Array")
                } else {
                  if (a == "setAuthor" || a == "setTitle") {
                    this.unplug(true, true);
                    this.setOutput(false);
                    this.setPreviousStatement(true);
                    this.setNextStatement(true);
                    this.appendValueInput("text").setCheck("String").appendField("为")
                  } else {
                    if (a == "setGeneration") {
                      this.unplug(true, true);
                      this.setOutput(false);
                      this.setPreviousStatement(true);
                      this.setNextStatement(true);
                      this.appendValueInput("Generation").setCheck("Generation").appendField("生成方式")
                    } else {
                      if (a == "setPage") {
                        this.unplug(true, true);
                        this.setOutput(false);
                        this.setPreviousStatement(true);
                        this.setNextStatement(true);
                        this.appendValueInput("pagecount").setCheck("Number").appendField("页数");
                        this.appendValueInput("text").setCheck("String").appendField("文本")
                      } else {
                        if (a == "setPages") {
                          this.unplug(true, true);
                          this.setOutput(false);
                          this.setPreviousStatement(true);
                          this.setNextStatement(true);
                          this.appendValueInput("array").setCheck("Array").appendField("文本列表")
                        } else {
                          alert("ERROR,DUDE!option1 == " + a)
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

Blockly.Blocks['item_potionItemMetaOperator'] = {
  init: function () {
    var a = new Blockly.FieldDropdown([["移除一个药水类型", "removeCustomEffect"], ["是否拥有一个药水类型", "hasCustomEffect"], ["移除所有药水类型", "clearCustomEffects"], ["获取自定义药水类型列表", "getCustomEffects"], ["设置主药水类型", "setMainEffect"]], function (b) {
      this.sourceBlock_.updateShape_(b)
    });
    this.appendValueInput("itemMeta").setCheck("itemMeta").appendField("药水（元数据）");
    this.appendDummyInput().appendField(a, "OPTION1");
    this.appendValueInput("PotionEffectType").setCheck(null).appendField("药水类型");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(100);
    this.setTooltip("药水的元数据操作");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }, mutationToDom: function () {
    var a = document.createElement("mutation");
    a.setAttribute("option1", this.getFieldValue("OPTION1"));
    return a
  }, domToMutation: function (b) {
    var a = b.getAttribute("option1");
    this.updateShape_(a)
  }, updateShape_: function (a) {
    var b = this.getFieldValue("OPTION1");
    if (b != a) {
      if (a != "removeCustomEffect" || a != "hasCustomEffect" || a != "setMainEffect") {
        if(this.getInput("PotionEffectType")) {
          this.removeInput("PotionEffectType");
        }
        //this.removeInput("PotionEffectType")
      }
      if (a == "removeCustomEffect") {
        this.unplug(true, true);
        this.setOutput(false);
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.appendValueInput("PotionEffectType").setCheck(null).appendField("药水类型")
      } else {
        if (a == "hasCustomEffect") {
          this.appendValueInput("PotionEffectType").setCheck(null).appendField("药水类型");
          this.unplug(true, true);
          this.setOutput(true, "Boolean");
          this.setPreviousStatement(false);
          this.setNextStatement(false)
        } else {
          if (a == "clearCustomEffects") {
            this.unplug(true, true);
            this.setOutput(false);
            this.setPreviousStatement(true);
            this.setNextStatement(true)
          } else {
            if (a == "getCustomEffects") {
              this.unplug(true, true);
              this.setOutput(true, "Array");
              this.setPreviousStatement(false);
              this.setNextStatement(false)
            } else {
              if (a == "hasCustomEffects") {
                this.unplug(true, true);
                this.setOutput(true, "Boolean");
                this.setPreviousStatement(false);
                this.setNextStatement(false)
              } else {
                if (a == "setMainEffect") {
                  this.unplug(true, true);
                  this.setOutput(false);
                  this.setPreviousStatement(true);
                  this.setNextStatement(true);
                  this.appendValueInput("PotionEffectType").setCheck(null).appendField("药水类型")
                } else {
                  alert("ERROR,DUDE!option1 == " + a)
                }
              }
            }
          }
        }
      }
    }
  }
};

Blockly.Blocks['item_potionItemMetaAddingData'] = {
  init: function () {
    this.appendDummyInput().appendField("加药水效果");
    this.appendValueInput("itemmeta").setCheck("itemMeta").appendField("药水（元数据）");
    this.appendValueInput("potion").setCheck("PotionEffect").appendField("药水效果");
    this.appendValueInput("boolean").setCheck("Boolean").appendField("是否覆盖");
    this.setInputsInline(false);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(100);
    this.setTooltip("对药水元数据中添加药水效果");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_fireworkItemMetaOperator'] = {
  init: function () {
    this.appendValueInput("FireWork").setCheck(["FireworkMeta", "itemMeta"]).appendField("烟花(元数据)");
    this.appendDummyInput().appendField(new Blockly.FieldDropdown([["添加一个效果", "addEffect_i_FireworkEffect"], ["删除所有效果", "clearEffects_void"], ["是否拥有任何效果", "hasEffects_ix_Boolean"], ["获得所有效果", "getEffects_ix_Array"], ["设置飞行时间(秒)", "setPower_i_Number"], ["获得飞行时间(秒)", "getPower_ix_Number"]], function (a) {
      this.sourceBlock_.updateShape_(a)
    }), "type");
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour(100);
    this.setTooltip("烟花元数据操作");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }, mutationToDom: function () {
    var b = document.createElement("mutation");
    b.setAttribute("option1", this.getFieldValue("type"));
    return b
  }, domToMutation: function (c) {
    var d = c.getAttribute("option1");
    this.updateShape_(d)
  }, updateShape_: function (b) {
    b = b.split("_");
    this.unplug(true, true);
    if(this.getInput("input")) {
      this.removeInput("input");
    }
    //this.removeInput("input");
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setOutput(false);
    if (b[1] == "void") {
    } else {
      if (b[1] == "i") {
        this.appendValueInput("input").setCheck(b[2])
      } else {
        this.setPreviousStatement(false);
        this.setNextStatement(false);
        this.setOutput(true, b[2])
      }
    }
  }
};

Blockly.Blocks['item_getMapWorld'] = {
  init: function() {
    this.appendValueInput("NAME").setCheck(null).appendField("地图");
    this.appendDummyInput().appendField("关联的世界");
    this.setOutput(true, null);
    this.setColour(240);
    this.setTooltip("地图所关联的世界");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_sendMapToUser'] = {
  init: function() {
    this.appendValueInput("player").setCheck("player").appendField("给玩家");
    this.appendValueInput("mapview").setCheck(null).appendField("发送地图");
    this.appendDummyInput();
    this.setOutput(true);
    this.setColour(240);
    this.setTooltip("向玩家发送地图");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_createWorldMap'] = {
  init: function() {
    this.appendDummyInput().appendField("创建地图");
    this.appendValueInput("world").setCheck("World").appendField("世界");
    this.appendValueInput("scale").setCheck("MapView.Scale").appendField("比例");
    this.appendValueInput("x").setCheck("Number").appendField("中心点 X 轴");
    this.appendValueInput("z").setCheck("Number").appendField("中心点 Z 轴");
    this.setInputsInline(false);
    this.setOutput(true, "WorldMap");
    this.setColour(100);
    this.setTooltip("创建世界地图");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_worldMapScale'] = {
  init: function() {
    this.appendDummyInput().appendField("地图比例").appendField(new Blockly.FieldDropdown([["最小", "CLOSEST"], ["小", "CLOSE"], ["大", "FAR"], ["最大", "FARTHEST"], ["正常", "NORMAL"]]), "OPTION1");
    this.setOutput(true, "MapView.Scale");
    this.setColour(100);
    this.setTooltip("地图比例");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_baseItemMetaCreate'] = {
  init: function () {
    this.appendDummyInput().appendField("创建原始新元数据");
    this.setOutput(true, "itemMeta");
    this.setColour(100);
    this.setTooltip("获取初始元数据");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['item_mapItemMetaOperator'] = {
  init: function () {
    var a = new Blockly.FieldDropdown([["获取颜色", "getColor"], ["获取位置名字", "getLocationName"], ["是否有颜色", "hasColor"], ["是否有位置名字", "hasLocationName"], ["是否经过缩放", "isScaling"], ["设置颜色", "setColor"], ["设置位置名字", "setLocationName"], ["设置是否经过缩放", "setScaling"]], function (b) {
      this.sourceBlock_.updateShape_(b)
    });
    this.appendValueInput("map").setCheck("itemMeta").appendField("地图（元数据）");
    this.appendDummyInput().appendField(a, "OPTION1");
    this.setInputsInline(true);
    this.setOutput(true, ["String", "Boolean", "Color"]);
    this.setColour(100);
    this.setTooltip("地图元数据");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }, mutationToDom: function () {
    var a = document.createElement("mutation");
    a.setAttribute("option1", this.getFieldValue("OPTION1"));
    return a
  }, domToMutation: function (b) {
    var a = b.getAttribute("option1");
    this.updateShape_(a)
  }, updateShape_: function (a) {
    var b = this.getFieldValue("OPTION1");
    if (b != a) {
      if (new RegExp("^set", "").test(a)) {
        this.unplug(true, true);
        if (this.getInput("value") != null) {
          this.removeInput("value")
        }
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setOutput(false);
        if (a == "setColor") {
          this.appendValueInput("value").setCheck("Color").appendField("颜色")
        } else {
          if (a == "setLocationName") {
            this.appendValueInput("value").setCheck("String").appendField("字符串")
          } else {
            if (a == "setScaling") {
              this.appendValueInput("value").setCheck("Boolean").appendField("为")
            }
          }
        }
      } else {
        this.unplug(true, true);
        if (this.getInput("value") != null) {
          this.removeInput("value")
        }
        this.setPreviousStatement(false);
        this.setNextStatement(false);
        this.setOutput(true, ["String", "Boolean", "Color"])
      }
    }
  }
};

Blockly.Blocks['items_headItemMetaOperator'] = {
  init: function () {
    var a = new Blockly.FieldDropdown([["获取主人", "getOwner"], ["是否存在主人", "hasOwner"], ["设置主人", "setOwner"]], function (b) {
      this.sourceBlock_.updateShape_(b)
    });
    this.appendValueInput("itemMeta").setCheck("itemMeta").appendField("头颅（元数据）");
    this.appendDummyInput().appendField(a, "OPTION1");
    this.setInputsInline(true);
    this.setOutput(true, "String");
    this.setColour(100);
    this.setTooltip("对头颅元数据操作");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }, mutationToDom: function () {
    var a = document.createElement("mutation");
    a.setAttribute("option1", this.getFieldValue("OPTION1"));
    return a
  }, domToMutation: function (b) {
    var a = b.getAttribute("option1");
    this.updateShape_(a)
  }, updateShape_: function (a) {
    var b = this.getFieldValue("OPTION1");
    if (b != a) {
      if (a != "setOwner") {
        if(this.getInput("name")) {
          this.removeInput("name");
        }
        //this.removeInput("name")
      }
      if (a == "getOwner") {
        this.unplug(true, true);
        this.setOutput(true);
        this.setPreviousStatement(false);
        this.setNextStatement(false);
        this.setOutput(true, "String")
      } else {
        if (a == "hasOwner") {
          this.unplug(true, true);
          this.setOutput(true);
          this.setPreviousStatement(false);
          this.setNextStatement(false);
          this.setOutput(true, "Boolean")
        } else {
          if (a == "setOwner") {
            this.unplug(true, true);
            this.setOutput(false);
            this.setPreviousStatement(true);
            this.setNextStatement(true);
            this.appendValueInput("name").appendField("主人名称（游戏ID）").setCheck("String")
          } else {
            alert("ERROR,option1 == " + a)
          }
        }
      }
    }
  },
};

Blockly.Blocks['worlds_createWorld'] = {
  init: function () {
    this.appendDummyInput().appendField("创建世界");
    this.appendValueInput("s_name").setCheck("String").appendField("世界名");
    this.appendValueInput("b_createStruct").setCheck("Boolean").appendField("是否生成建筑");
    this.appendValueInput("type").setCheck("WorldType").appendField("世界类型");
    this.appendValueInput("seed").setCheck("Number").appendField("世界种子");
    this.appendValueInput("env").setCheck("World.Environment").appendField("世界环境");
    this.setOutput(true, "World");
    this.setColour(355);
    this.setTooltip("创建新世界");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['worlds_newWorldCreator'] = {
  init: function () {
    this.appendValueInput("name").setCheck("String").appendField("新的世界创建器 世界名");
    this.setInputsInline(true);
    this.setOutput(true, "WorldCreator");
    this.setColour(355);
    this.setTooltip("世界创建器-插入型");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['worlds_settingWorldCreator'] = {
  init: function () {
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.appendValueInput("creator").setCheck("WorldCreator").appendField("设置 世界创建器");
    this.appendValueInput("f").setCheck(null).appendField("").appendField(new Blockly.FieldDropdown([["是否生成建筑", "Fb"], ["世界类型", "Ft"], ["世界种子", "Fs"], ["世界环境", "Fe"], ["生成器", "Fg"]]), "F").appendField("为");
    this.setInputsInline(true);
    this.setColour(355);
    this.setTooltip("世界创建器的设置");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['worlds_settingWorldLocation'] = {
  init: function () {
    this.appendDummyInput().appendField("位置");
    this.appendValueInput("world").setCheck("World").appendField("世界");
    this.appendValueInput("x").setCheck("Number").appendField("x");
    this.appendValueInput("y").setCheck("Number").appendField("y");
    this.appendValueInput("z").setCheck("Number").appendField("z");
    this.setOutput(true, "location");
    this.setColour(355);
    this.setTooltip("设置可指定世界的位置");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['worlds_entityListNearBy'] = {
  init: function () {
    this.appendDummyInput().appendField("得到周围的实体列表").appendField(new Blockly.FieldImage("http://www.baidu.com/img/icon/list3.png", 15, 15, "[]"));
    this.appendValueInput("location").setCheck("location").appendField("位置");
    this.appendValueInput("x").setCheck("Number").appendField("范围 x值");
    this.appendValueInput("y").setCheck("Number").appendField("范围 y值");
    this.appendValueInput("z").setCheck("Number").appendField("范围 z值");
    this.setOutput(true, "Array");
    this.setColour(355);
    this.setTooltip("获取特定位置附近的实体列表");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_createInventory02'] = {
  init: function () {
    this.appendDummyInput().appendField("创建物品栏");
    this.appendValueInput("type").setCheck("InventoryType").appendField("类型");
    this.appendValueInput("player").setCheck("player").appendField("所有者");
    this.appendValueInput("title").setCheck("String").appendField("名称（小于16个字符）");
    this.setInputsInline(false);
    this.setOutput(true, "inventory");
    this.setColour(105);
    this.setTooltip("创建物品栏");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_InventoryEnum'] = {
  init: function () {
    this.appendDummyInput().appendField("物品栏类型").appendField(new Blockly.FieldDropdown([["铁砧", "ANVIL"], ["信标", "BEACON"], ["酿造", "BREWING"], ["箱子", "CHEST"], ["玩家合成", "CRAFTING"], ["创造(不可打开)", "CREATIVE"], ["发射器", "DISPENSER"], ["投掷器(不可打开)", "DROPPER"], ["附魔", "ENCHANTING"], ["末影箱", "ENDER_CHEST"], ["熔炉", "FURNACE"], ["漏斗", "HOPPER"], ["交易(不可打开)", "MERCHANT"], ["玩家", "PLAYER"], ["合成", "WORKBENCH"]]), "option");
    this.setOutput(true, "InventoryType");
    this.setColour(105);
    this.setTooltip("物品栏类型枚举");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['items_getInventoryType'] = {
  init: function () {
    this.appendValueInput("inventory").setCheck("inventory").appendField("物品栏");
    this.appendDummyInput().appendField("的种类");
    this.setInputsInline(true);
    this.setOutput(true, "inventoryType");
    this.setColour(100);
    this.setTooltip("获取物品栏的种类");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['getOnesTabListName'] = {
  init: function() {
    this.appendValueInput("NAME").setCheck("player");
    this.appendDummyInput().appendField("的tab列表显示名");
    this.setInputsInline(true);
    this.setOutput(true, "String");
    this.setColour(45);
    this.setTooltip("得到玩家显示在tab列表中的名称");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['setOnesTabListName'] = {
  init: function() {
    this.appendValueInput("player").setCheck("player").appendField("设置玩家");
    this.appendValueInput("listname").setCheck("String").appendField("在tab列表中的名称为");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(45);
    this.setTooltip("设置玩家显示在Tab列表中的名称");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['eventTypeOfWeather'] = {
  init: function () {
    this.appendDummyInput().appendField("天气").appendField(new Blockly.FieldDropdown([["雷击", "lightningStrike"], ["打雷", "thunderChange"], ["切换", "weatherChange"]]), "NAME");
    this.setOutput(true, "eventType");
    this.setColour(210);
    this.setTooltip("天气事件的类型");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['logic_try_catch_finally'] = {
  init: function () {
    this.appendDummyInput().appendField("尝试去做");
    this.appendStatementInput("tryToDoSomething").setCheck(null);
    this.appendDummyInput().appendField("如果失败了");
    this.appendStatementInput("catchSomething").setCheck(null).appendField("则");
    this.appendDummyInput().appendField("最后执行");
    this.appendStatementInput("finallyDoSomething").setCheck(null);
    this.setPreviousStatement(true);
    this.setNextStatement(true);
    this.setColour(200);
    this.setTooltip("尝试去做一些事，失败则进行异常处理");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['logic_getexception'] = {
  init: function () {
    this.appendDummyInput().appendField("捕获到的异常");
    this.setOutput(true);
    this.setColour(200);
    this.setTooltip("获取捕获到的异常（默认是用e变量）");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['getExceptionLineNumber'] = {
  init: function () {
    this.appendDummyInput().appendField("获得错误行号");
    this.setOutput(true, "Number");
    this.setColour(200);
    this.setTooltip("获取异常所在的行号");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};

Blockly.Blocks['logic_throwexception'] = {
  init: function () {
    this.appendValueInput("exception").setCheck(null).appendField("将");
    this.appendDummyInput().appendField("作为异常抛出去");
    this.setInputsInline(true);
    this.setPreviousStatement(true);
    this.setColour(200);
    this.setTooltip("抛出异常");
    this.setHelpUrl("http://www.helloworldroom.com/")
  }
};







