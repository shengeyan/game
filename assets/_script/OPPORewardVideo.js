Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.OPPORewardVideo = undefined;
var $9Instance = require("Instance");
var $9AudioManager = require("AudioManager");
var $9ToastManager = require("ToastManager");
var $9SysData = require("SysData");
var _0x4b400e = window.qg;
var exp_OPPORewardVideo = function () {
  function _ctor() {
    this._rewardVideoAd = new Map();
    this._rewardComplete = new Map();
    this.playing = false;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.create = function (p0, p1) {
    var _pe = this;
    var _pG = this;
    this._rewardComplete.set(p0, p1);
    if (0 == this._rewardVideoAd.has(p0)) {
      console.log("创建视频", p0);
      var _tb = _0x4b400e.createRewardedVideoAd({
        adUnitId: p0
      });
      if (_tb) {
        _tb.onError(function (p2) {
          var _wz = p2.errCode;
          console.log("广告拉取失败 ", p0, _wz);
          _pe.playing = false;
          cc.game.resume();
          $9AudioManager.AudioManager.getInstance().resumeAll();
          $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
          var _Cp = _pG._rewardComplete.get(p0);
          null != _Cp && _Cp(_wz);
        });
        _tb.onClose(function (p2) {
          cc.game.resume();
          $9AudioManager.AudioManager.getInstance().resumeAll();
          _pe._rewardVideoAd.get(p0).showing = false;
          if (p2 && p2.isEnded) {
            _pe.playing = false;
            console.log("视频播放完毕", p2);
            var _LN = _pG._rewardComplete.get(p0);
            null != _LN && _LN(true);
          } else {
            var _OC = _pG._rewardComplete.get(p0);
            null != _OC && _OC(false);
            console.log("中途退出");
            $9ToastManager.ToastManager.getInstance().show("观看完整广告才可以获得奖励！");
          }
        });
      } else {
        console.log("创建激励视频组件失败");
      }
      this._rewardVideoAd.set(p0, _tb);
    }
  };
  _ctor.prototype.destroy = function (p0) {
    if (this._rewardVideoAd.has(p0)) {
      this._rewardVideoAd.get(p0).destroy();
      this._rewardVideoAd["delete"](p0);
      this._rewardComplete["delete"](p0);
    }
  };
  _ctor.prototype.playVideo = function (p0, p1) {
    var _bcI = this;
    0 == this.playing && (this.playing = true);
    this.create(p0, p1);
    this._rewardVideoAd.get(p0).show().then(function () {
      _bcI._gamePause();
    }).catch(function (p2) {
      _bcI.playing = false;
      console.log(" 激励存在异常", JSON.stringify(p2));
      $9ToastManager.ToastManager.getInstance().show("获取广告失败！");
    });
  };
  _ctor.prototype._gamePause = function () {
    "ios" == _0x4b400e.getSystemInfoSync().brand && ($9SysData.SysData.getInstance().playRewardVideoAd = true);
    console.log(" 激励视频展示成功 ");
    $9AudioManager.AudioManager.getInstance().pauseAll();
  };
  return _ctor;
}();
exports.OPPORewardVideo = exp_OPPORewardVideo;