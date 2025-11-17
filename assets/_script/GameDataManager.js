Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameDataManager = undefined;
var $9PlatformManager = require("PlatformManager");
var $9HttpUtils = require("HttpUtils");
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var exp_GameDataManager = function () {
  function _ctor() {}
  _ctor.loadServerUserDataVersion = function (p0) {
    undefined === p0 && (p0 = null);
    if (!_ctor.isRecovering) {
      var _mv = $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey;
      var _oN = $9GameUser.GameUser.getInstance().openid;
      $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/getUserDataVersion", null, {
        appkey: _mv,
        openid: _oN
      }, true, function (p1, p2) {
        console.info("loadServerUserDataVersion  isSuccess:  ", p1, "  data:  ", JSON.stringify(p2));
        if (p1 && p2 && p2.data && p2.data.version) {
          if (Number(p2.data.version) > $9GameUser.GameUser.getInstance().dataSubmitVersion) {
            _ctor.recoveryData(true);
          } else {
            console.info("loadServerUserDataVersion dataSubmitVersion:", $9GameUser.GameUser.getInstance().dataSubmitVersion);
          }
        }
        p0 && p0();
      });
    }
  };
  _ctor.recoveryData = function (p0, p1) {
    var _GI = this;
    undefined === p0 && (p0 = false);
    undefined === p1 && (p1 = null);
    if (!_ctor.isRecovering) {
      _ctor.isRecovering = true;
      var _KN = $9GameConfig.GameConfig.platformConfig[$9PlatformManager.PlatformManager.getInstance().platformType].appKey;
      var _Nf = $9GameUser.GameUser.getInstance().openid;
      $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/getUserData", null, {
        appkey: _KN,
        openid: _Nf
      }, true, function (p2, p3) {
        if (p2) {
          if (p3 && p3.data && p3.data.data) {
            _GI.recoverData = p3.data.data;
            p0 && _GI.recoverData && $9GameUser.GameUser.getInstance().recoverData(_GI.recoverData);
          } else {
            "" == p3.data.data && console.log("未查询到您的云端数据，请稍后重试！");
          }
        } else {
          console.log("网络请求错误，请稍后再试");
        }
        p1 && p1();
      });
    }
  };
  _ctor.recoverData = null;
  _ctor.isRecovering = false;
  return _ctor;
}();
exports.GameDataManager = exp_GameDataManager;