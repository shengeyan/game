var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ConfigManager = undefined;
var $9BundleUtils = require("BundleUtils");
var $9Instance = require("Instance");
var $9RandomUtils = require("RandomUtils");
var $9UIConfig = require("UIConfig");
var $9ServerManager = require("ServerManager");
var exp_ConfigManager = function () {
  function _ctor() {
    this.confTotal = {};
    this.confRank = [];
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.getConfTotal = function (p0) {
    if ($9ServerManager.ServerManager.getInstance().remoteLevelConf) {
      return $9ServerManager.ServerManager.getInstance().remoteLevelConf["level_" + p0];
    } else {
      return this.confTotal["level_" + p0];
    }
  };
  _ctor.prototype.getConfTotalLen = function () {
    return Object.keys(this.confTotal).length;
  };
  _ctor.prototype.getConfRank = function () {
    return this.confRank;
  };
  _ctor.prototype.getConfRankLen = function () {
    return this.confRank.length;
  };
  _ctor.prototype.getConfRankRandom = function () {
    var _cfo = [];
    for (var _cfT = []; _cfo.length < 15;) {
      var _cgV = $9RandomUtils.RandomUtils.randInt(0, this.getConfRankLen() - 1);
      -1 === _cfo.indexOf(_cgV) && _cfo.push(_cgV);
    }
    for (var _ckj = 0; _ckj < _cfo.length; _ckj++) {
      var _clD = _cfo[_ckj];
      _cfT.push(this.getConfRank()[_clD]);
    }
    return _cfT;
  };
  _ctor.prototype.initData = function () {
    this.confTotal = {};
    this.confRank = [];
  };
  _ctor.prototype.loadConf = function (p0) {
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function (p1) {
        switch (p1.label) {
          case 0:
            this.initData();
            return [4, this._loadConfLevelTotal()];
          case 1:
            p1.sent();
            return [4, this._loadConfRank()];
          case 2:
            p1.sent();
            p0 && p0();
            return [2];
        }
      });
    });
  };
  _ctor.prototype._loadConfLevelTotal = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _cDT = this;
      return cc__generator(this, function () {
        return [2, new Promise(function (p0, p1) {
          $9BundleUtils.BundleUtils.loadBundleInnerResByBundleName($9UIConfig.BundleName.GameJson, "ConfTotal", cc.JsonAsset, function (p2, p3) {
            if (p2) {
              cc.log("加载ConfTotal失败,", p2);
              return void p1(p2);
            }
            _cDT.confTotal = p3.json;
            p0();
          });
        })];
      });
    });
  };
  _ctor.prototype._loadConfRank = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _cRy = this;
      return cc__generator(this, function () {
        return [2, new Promise(function (p0, p1) {
          $9BundleUtils.BundleUtils.loadBundleInnerResByBundleName($9UIConfig.BundleName.GameJson, "ConfRank", cc.JsonAsset, function (p2, p3) {
            if (p2) {
              cc.log("加载ConfRank失败,", p2);
              return void p1(p2);
            }
            _cRy.confRank = p3.json;
            p0();
          });
        })];
      });
    });
  };
  return _ctor;
}();
exports.ConfigManager = exp_ConfigManager;