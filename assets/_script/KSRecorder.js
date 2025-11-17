Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KSRecorder = undefined;
var $9GameData = require("GameData");
var $9ToastManager = require("ToastManager");
var $9Instance = require("Instance");
var _0x323e81 = window.ks;
var exp_KSRecorder = function () {
  function _ctor() {
    this.recorder = null;
    this.videoPath = null;
    this.getVideo = false;
    this.videoTime = 0;
    this.recording = false;
    this.active = !_0x323e81 || "devtools" == _0x323e81.getSystemInfoSync().platform;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.initGameRecorderManager = function () {
    var _qq = this;
    if (_0x323e81 && !this.active) {
      this.recorder = _0x323e81.getGameRecorder();
      this.recorder.on("stop", function (p0) {
        console.log("对局回放时长: " + p0.duration);
        _qq.onStop(p0);
      });
      this.recorder.on("error", function (p0) {
        var _wW = p0.error;
        $9GameData.GameData.startTranscribeTime = 0;
        _wW.code === _0x323e81.error.GameRecorder_NotSupported && $9ToastManager.ToastManager.getInstance().show("当前设备不支持录制游戏画面");
        console.log("recorder=========error>>>>>>>>>>>>>>", _wW);
      });
    }
  };
  _ctor.prototype.start = function () {
    if (_0x323e81 && !this.active && this.recorder) {
      console.log("开始录制");
      this.recording = true;
      this.videoTime = 0;
      this.recorder.start();
    }
  };
  _ctor.prototype.stop = function () {
    if (_0x323e81 && !this.active && this.recorder) {
      console.log("结束录制");
      this.recorder.stop();
    }
  };
  _ctor.prototype.pause = function () {
    _0x323e81 && !this.active && this.recorder && this.recorder.pause();
  };
  _ctor.prototype.resume = function () {
    _0x323e81 && !this.active && this.recorder && this.recorder.resume();
  };
  _ctor.prototype.onStop = function (p0) {
    this.recording = false;
    this.videoPath = "";
    this.getVideo = false;
    this.videoPath = p0.videoPath;
    console.log("onStop", this.videoTime, p0.videoPath);
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    console.log("shareAppMessage", this.active, this.recording);
    this.recorder.publishVideo({
      video: this.videoPath,
      callback(p1) {
        if (null != p1) {
          console.log("分享录屏失败: " + JSON.stringify(p1));
          return void (p0 && p0.fail());
        }
        console.log("分享录屏成功", p1);
        p0 && p0.success();
      }
    });
  };
  return _ctor;
}();
exports.KSRecorder = exp_KSRecorder;