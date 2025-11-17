var _0x13b0e9;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ADAbilityManager = exports.ADAB_DATA = exports.AD_VIDEO_KEY = undefined;
var _0xb1e5b1;
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9HttpUtils = require("HttpUtils");
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9PlatformManager = require("PlatformManager");
(function (p0) {
  p0[p0.global_scene = 0] = "global_scene";
})(_0xb1e5b1 = exports.AD_VIDEO_KEY || (exports.AD_VIDEO_KEY = {}));
exports.ADAB_DATA = ((_0x13b0e9 = {})[_0xb1e5b1.global_scene] = {
  gift_scene: "总游戏页",
  gift_name: "总广告点"
}, _0x13b0e9);
var exp_ADAbilityManager = function () {
  function _ctor() {
    this._isInit = false;
    this.start_video_times = 0;
    this.start_success_video_times = 0;
    this.openFlag = false;
    this.pluginInit = false;
    this.try_times = 1;
  }
  _ctor.prototype.init = function () {
    if ($9PlatformUtils.PlatformUtils.isWechat() || $9PlatformUtils.PlatformUtils.isWebMobile()) {
      if (0 == $9GameConfig.GameConfig.isOpenADAbility) {
        return console.log("<---代码未开启 ADAbilityManager 功能---->");
      }
      console.log("<==============init ADAbilityManager------------>");
      _ctor.IS_DEBUG && console.warn("*===*===*  ADAbilityManager 调试模式开启  *===*===*");
      if (!this._isInit) {
        this._isInit = true;
        this.initSaveData();
        this.initPlugin();
        this.initServeConfig();
      }
    }
  };
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.onAdShow = function (p0) {
    if (this.checkIsOpen(p0)) {
      console.log("<-onAdShow->", p0);
      var _MA = $9GameUser.GameUser.getInstance().adVideoTime;
      if (_MA && _MA[p0]) {
        if (_MA[p0][0]) {
          _MA[p0][0] += 1;
        } else {
          _MA[p0][0] = 1;
        }
      }
      $9GameUser.GameUser.getInstance().adVideoTime = _MA;
    }
  };
  _ctor.prototype.onAdSuccess = function (p0) {
    var _UI = this;
    if (this.checkIsOpen(p0)) {
      console.log("<<==onAdSuccess==>>", p0);
      var _Xe = $9GameUser.GameUser.getInstance().adVideoTime;
      if (_Xe && _Xe[p0]) {
        if (_Xe[p0][1]) {
          _Xe[p0][1] += 1;
        } else {
          _Xe[p0][1] = 1;
        }
      }
      $9GameUser.GameUser.getInstance().adVideoTime = _Xe;
      if (_ctor.IS_DEBUG || _Xe[p0][0] >= this.start_video_times && _Xe[p0][1] >= this.start_success_video_times) {
        this.try_times = 1;
        setTimeout(function () {
          _UI && _UI.getUserLabel(p0);
        }, 3e4);
      }
    }
  };
  _ctor.prototype.initSaveData = function () {
    var _bkU = $9GameUser.GameUser.getInstance().adVideoTime;
    if (_bkU && 0 != _bkU.length) {
      if (_bkU.length < Object.keys(_0xb1e5b1).length) {
        for (var _but in _0xb1e5b1) {
          isNaN(Number(_but)) && null == _bkU[_bvh = _0xb1e5b1[_but]] && (_bkU[_bvh] = [0, 0]);
        }
        $9GameUser.GameUser.getInstance().adVideoTime = _bkU;
      }
    } else {
      var _btM = [];
      for (var _but in _0xb1e5b1) {
        var _bvh;
        isNaN(Number(_but)) && (_btM[_bvh = _0xb1e5b1[_but]] = [0, 0]);
      }
      $9GameUser.GameUser.getInstance().adVideoTime = _btM;
    }
  };
  _ctor.prototype.initPlugin = function () {
    try {
      if ("undefined" != (typeof requirePlugin === "undefined" ? "undefined" : typeof requirePlugin)) {
        var _bCw = (0, requirePlugin("MiniGameCommon", {
          enableRequireHostModule: true,
          customEnv: {
            wx: wx
          }
        }).default)();
        if (undefined === _bCw || undefined === _bCw.canIUse) {
          console.error("miniGameCommon create error");
          this.pluginInit = false;
        } else {
          GameGlobal.miniGameCommon = _bCw;
          this.pluginInit = true;
        }
      }
    } catch (_0x5e299b) {
      console.error("初始化组件失败：", _0x5e299b);
      this.pluginInit = false;
    }
  };
  _ctor.prototype.initServeConfig = function () {
    var _bPl = this;
    var _bPN = {};
    var _bQn = $9GameUser.GameUser.getInstance().promotionId;
    var _bRD = $9GameUser.GameUser.getInstance().ksCampaignId;
    _bQn && (_bPN.promotionid = _bQn);
    _bRD && (_bPN.ksCampaignId = _bRD);
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/getUserKeyBehavior", null, _bPN, true, function (p0, p1) {
      if (p0 && p1 && p1.data) {
        console.log("广告能力预测", p1);
        if (p1.data.gift_value && p1.data.gift_value_success) {
          _bPl.openFlag = true, _bPl.start_video_times = p1.data.gift_value, _bPl.start_success_video_times = p1.data.gift_value_success;
        } else {
          _bPl.openFlag = false;
        }
      } else {
        _bPl.openFlag = false;
      }
      console.log("广告能力预测--获取配置结果：", _bPl.start_video_times, _bPl.start_success_video_times);
    });
  };
  _ctor.prototype.getUserLabel = function (p0) {
    var _ckY = this;
    null == p0 && (p0 = _0xb1e5b1.global_scene);
    var _cmN;
    var _cni;
    var _cnD;
    var _cnY;
    var _cot = exports.ADAB_DATA[p0];
    if (_cot) {
      _cmN = _cot.gift_scene;
      _cni = _cot.gift_name;
      _cnD = $9GameUser.GameUser.getInstance().adVideoTime[p0][0];
      _cnY = $9GameUser.GameUser.getInstance().adVideoTime[p0][1];
    }
    var _cuH = {
      gift_scene: _cmN,
      gift_name: _cni,
      "gift value": _cnD,
      gift_value_success: _cnY
    };
    var _cxQ = JSON.stringify(_cuH);
    console.log("<======reportData=======>", _cxQ);
    GameGlobal.miniGameCommon.getUserLabel({
      reportData: _cxQ,
      labelId: "iaa_feature"
    }).then(function (p1) {
      console.log("<---getUserLabel success:", p1);
      if (p1 && p1.encryptedData && p1.iv) {
        _ckY.sendPassword(p1.encryptedData, p1.iv);
      } else {
        _ckY.tryAgain(p0);
      }
    }).catch(function (p1) {
      console.log("<---getUserLabel fail:", p1);
      _ckY.tryAgain(p0);
    });
  };
  _ctor.prototype.tryAgain = function (p0) {
    var _cLW = this;
    if (this.try_times > 0) {
      this.try_times -= 1;
      setTimeout(function () {
        _cLW.getUserLabel(p0);
      }, 1e4);
    }
  };
  _ctor.prototype.sendPassword = function (p0, p1) {
    console.log("发送密文到后端========");
    $9PlatformManager.PlatformManager.getInstance().sendEvent("_yk_app_key", {
      encryptedData: p0,
      iv: p1
    });
  };
  _ctor.prototype.checkIsOpen = function (p0) {
    return !(!$9PlatformUtils.PlatformUtils.isWechat() && !$9PlatformUtils.PlatformUtils.isWebMobile() || !$9GameConfig.GameConfig.isOpenADAbility || !this.openFlag || !this.pluginInit || null == p0);
  };
  _ctor.IS_DEBUG = false;
  return _ctor;
}();
exports.ADAbilityManager = exp_ADAbilityManager;