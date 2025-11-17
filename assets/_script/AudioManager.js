Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AudioManager = undefined;
var $9UIConfig = require("UIConfig");
var $9GameUser = require("GameUser");
var $9BundleUtils = require("BundleUtils");
var $9CCUtils = require("CCUtils");
var $9Instance = require("Instance");
var exp_AudioManager = function () {
  function _ctor() {
    this._soundPlayingMap = {};
    this.audioDir = "Audio/";
    this.bgm = "";
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.playSound = function (p0, p1, p2, p3) {
    var _pu = this;
    undefined === p1 && (p1 = false);
    undefined === p2 && (p2 = 1);
    undefined === p3 && (p3 = null);
    if ($9GameUser.GameUser.getInstance().audio) {
      var _tZ = this.audioDir + p0;
      -1 != p0.indexOf("/") && (_tZ = p0);
      $9CCUtils.CCUtils.loadResSync(_tZ, cc.AudioClip).then(function (p4) {
        if (null != p4) {
          var _yL = cc.audioEngine.playEffect(p4, p1);
          cc.audioEngine.setVolume(_yL, p2);
          _pu._soundPlayingMap[p0] = _yL;
          p3 && p3(_yL, p4.duration);
        } else {
          p3 && p3(-1, 0);
        }
      });
    } else {
      p3 && p3(-1, 0);
    }
  };
  _ctor.prototype.stopByName = function (p0) {
    cc.audioEngine.stop(this._soundPlayingMap[p0]);
  };
  _ctor.prototype.stop = function (p0) {
    cc.audioEngine.stop(p0);
  };
  _ctor.prototype.stopAll = function () {
    cc.audioEngine.stopAll();
  };
  _ctor.prototype.resumeAll = function () {
    $9GameUser.GameUser.getInstance().bgm && cc.audioEngine.resumeMusic();
  };
  _ctor.prototype.pauseAll = function () {
    cc.audioEngine.pauseAll();
  };
  _ctor.prototype.pauseMusic = function () {
    cc.audioEngine.pauseMusic();
  };
  _ctor.prototype.stopMusic = function () {
    cc.audioEngine.stopMusic();
  };
  _ctor.prototype.resumeMusic = function () {
    this.playBGM(this.bgm);
  };
  _ctor.prototype.getState = function (p0) {
    return cc.audioEngine.getState(p0);
  };
  _ctor.prototype.playBGM = function (p0, p1, p2) {
    undefined === p1 && (p1 = .8);
    undefined === p2 && (p2 = "Audio/");
    if (!(this.bgm == p0 && cc.audioEngine.isMusicPlaying())) {
      this.bgm = p0;
      if ($9GameUser.GameUser.getInstance().bgm) {
        cc.audioEngine.stopMusic(), $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Res, p2 + p0, cc.AudioClip).then(function (p3) {
          null != p3 && $9GameUser.GameUser.getInstance().bgm && cc.audioEngine.setVolume(cc.audioEngine.playMusic(p3, true), p1);
        });
      }
    }
  };
  return _ctor;
}();
exports.AudioManager = exp_AudioManager;