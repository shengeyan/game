Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ServerManager = undefined;
var $9PlatformManager = require("PlatformManager");
var $9HttpUtils = require("HttpUtils");
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameShareManager = require("GameShareManager");
var exp_ServerManager = function () {
  function _ctor() {
    this.isLoadConfigFinish = false;
    this.remoteLevelConf = null;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.loadConfig = function (p0) {
    undefined === p0 && (p0 = null);
    this.loadServerData(function () {
      p0 && p0();
    });
    this.loadAddWhiteList();
    this.loadShareConfig();
    this.loadServerRankingList();
    this.isLoadConfigFinish = true;
  };
  _ctor.prototype.loadServerData = function (p0) {
    var _yC = this;
    undefined === p0 && (p0 = null);
    cc.log("ServerManager loadServerData >>>>>>>>>>>>>>>> ", $9PlatformManager.PlatformManager.getInstance().platformType, $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType]);
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/configV3", null, {
      appkey: $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey,
      version: $9GameConfig.GameConfig.version
    }, true, function (p1, p2) {
      cc.log("ServerConfig  isSuccess:  ", p1, "  data:  ", p2);
      if (p1) {
        if (p2 && p2.data && p2.data.config) {
          var _NB = p2.data.config.wxCfg;
          _NB && $9GameShareManager.GameShareManager.getInstance().initShareConfigs(_NB);
        } else {
          _yC.remoteLevelConf = null;
        }
      } else {
        _yC.remoteLevelConf = null;
      }
      p0 && p0();
    });
  };
  _ctor.prototype.loadAddWhiteList = function (p0) {
    undefined === p0 && (p0 = null);
    cc.log("ServerManager loadAddWhiteList >>>>>>>>>>>>>>>> ", $9PlatformManager.PlatformManager.getInstance().platformType, $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType]);
    var _baA = $9GameUser.GameUser.getInstance().openid;
    var _bbL = "" != _baA ? _baA.slice(_baA.length - 10, _baA.length) : "";
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/getGM", null, {
      appkey: $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey,
      userId: _bbL
    }, true, function (p1, p2) {
      cc.log("loadAddWhiteList  isSuccess:  ", p1, "  data:  ", p2);
      if (p2.data && "0" == p2.data.code) {
        $9GameConfig.GameConfig.gmStatus = true;
        $9GameConfig.GameConfig.isShowAD = false;
      } else {
        $9GameConfig.GameConfig.gmStatus = !!$9PlatformUtils.PlatformUtils.isWebMobile();
      }
      p0 && p0();
    });
  };
  _ctor.prototype.loadShareConfig = function () {
    cc.log("ServerManager loadShareConfig >>>>>>>>>>>>>>>> ", $9PlatformManager.PlatformManager.getInstance().platformType, $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType]);
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/shareConfig", null, {
      appkey: $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey
    }, true, function (p0, p1) {
      cc.log("loadShareConfig  isSuccess:  ", p0, "  data:  ", p1);
      p1.data && p1.data.config && ($9GameData.GameData.shareConfig = p1.data.config);
    });
  };
  _ctor.prototype.loadServerRankingList = function (p0) {
    undefined === p0 && (p0 = null);
    console.log("ServerManager  loadServerRankingList");
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/gameRank", null, {
      appkey: $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey,
      openid: $9GameUser.GameUser.getInstance().openid,
      user_score: "0",
      user_level: $9GameUser.GameUser.getInstance().currentLevel.toString()
    }, true, function (p1, p2) {
      console.log("ServerManager  loadServerRankingList  isSuccess:  ", p1, "  data:  ", p2);
      p1 && p2 && p2.data && ($9GameData.GameData.serverRankData = p2.data);
      p0 && p0();
    });
  };
  _ctor.prototype.getServerUserCurrentRank = function (p0) {
    undefined === p0 && (p0 = null);
    console.log("ServerManager getServerUserCurrentRank");
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/getUserLevelRank", null, {
      appkey: $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey,
      level: $9GameUser.GameUser.getInstance().currentLevel.toString()
    }, true, function (p1, p2) {
      console.log("ServerManager getServerUserCurrentRank  isSuccess:  ", p1, "  data:  ", p2);
      if (p1 && p2 && p2.data) {
        p0 && p0(Number(p2.data.rank));
      } else {
        p0 && p0(0);
      }
    });
  };
  return _ctor;
}();
exports.ServerManager = exp_ServerManager;