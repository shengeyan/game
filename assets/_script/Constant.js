var _0x6b634c;
var _0x26b4cf;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Constant = undefined;
var $9GameConfig = require("GameConfig");
var exp_Constant = function () {
  function _ctor() {}
  _ctor.BottleWidth = 91;
  _ctor.Half_BottleWidth = .5 * _ctor.BottleWidth;
  _ctor.BottleHeight = 242;
  _ctor.Half_BottleHeight = .5 * _ctor.BottleHeight;
  _ctor.Bottle_Shadow_DiffX = -12;
  _ctor.Bottle_Shadow_DiffY = 47;
  _ctor.GridHeight = 40;
  _ctor.GridOneHeight = 60;
  _ctor.BottleAngles = [95, 78, 66, 54, 42];
  _ctor.WaterMaxY = [0, 60, 100, 140, 180, 220];
  _ctor.ZIndexPourWater = 999;
  _ctor.ZIndexBottleSelect = 99;
  _ctor.WaterMaxCount = 4;
  _ctor.CollectMaxLevel = 121;
  _ctor.MaxHeart = 5;
  _ctor.HeartIntervalTime = 600;
  _ctor.HeartInfiniteTime = [30, 60];
  _ctor.PourWaterAudios = [$9GameConfig.AudioName.PourWater1, $9GameConfig.AudioName.PourWater2, $9GameConfig.AudioName.PourWater3, $9GameConfig.AudioName.PourWater4];
  _ctor.GamePocketSpineSkin = {
    0: "",
    1: "cheng",
    2: "huang",
    3: "lv",
    4: "sheng_lan",
    5: "lan",
    6: "zi",
    7: "hui",
    8: "hong"
  };
  _ctor.GamePocketSpinePos = {
    0: [0, 0],
    1: [10, 114],
    2: [20, 118],
    3: [18, 118],
    4: [18, 118],
    5: [11, 115],
    6: [17, 117],
    7: [26, 117],
    8: [5, 114]
  };
  _ctor.GameColorData = {
    0: {
      id: 0,
      color: "#4d4d4d",
      color_top: "#8b8b8b",
      name: "灰"
    },
    1: {
      id: 0,
      color: "#f6700f",
      color_top: "#ff9a28",
      name: "橙"
    },
    2: {
      id: 1,
      color: "#dac10d",
      color_top: "#fffa33",
      name: "黄"
    },
    3: {
      id: 2,
      color: "#01b700",
      color_top: "#33e833",
      name: "绿"
    },
    4: {
      id: 3,
      color: "#003cd2",
      color_top: "#4073f1",
      name: "蓝"
    },
    5: {
      id: 4,
      color: "#42b8f5",
      color_top: "#91ecff",
      name: "浅蓝"
    },
    6: {
      id: 5,
      color: "#3e006b",
      color_top: "#7b31b0",
      name: "紫"
    },
    7: {
      id: 6,
      color: "#744311",
      color_top: "#e2903c",
      name: "棕"
    },
    8: {
      id: 7,
      color: "#ff0507",
      color_top: "#ff6e6e",
      name: "红"
    }
  };
  _ctor.PropAttr = [{
    res: "",
    name: "打 乱"
  }, {
    res: "",
    name: "撤 回"
  }, {
    res: "",
    name: "增加瓶子"
  }];
  _ctor.RewardAdScene = ((_0x6b634c = {})[0] = "game_shuffle", _0x6b634c[1] = "game_undo", _0x6b634c[2] = "game_addBottle", _0x6b634c[10] = "unlock_bag", _0x6b634c[11] = "unlock_bottle", _0x6b634c[12] = "heart_full", _0x6b634c[13] = "heart_infinite", _0x6b634c);
  _ctor.RewardAdLevelType = ((_0x26b4cf = {})[0] = "NORMAL_LEVEL", _0x26b4cf);
  _ctor.NewPlayUnlockLevel = {
    1: {
      level: 3,
      desc: "打包任意奶茶可解锁白色标签瓶子"
    },
    2: {
      level: 6,
      desc: "打包对应颜色奶茶才能解锁标签瓶子"
    },
    3: {
      level: 7,
      desc: "倒出上方的水就能显现未知颜色"
    }
  };
  return _ctor;
}();
exports.Constant = exp_Constant;