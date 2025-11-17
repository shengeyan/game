Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.OPPORecorder = undefined;
var $9Instance = require("Instance");
var _0x172d99 = window.qg;
var exp_OPPORecorder = function () {
  function _ctor() {
    this.recorder = null;
    this.videoPath = null;
    this.getVideo = false;
    this.videoTime = 0;
    this.recording = false;
    this.active = !_0x172d99 || "devtools" == _0x172d99.getSystemInfoSync().appName;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.start = function () {
    if (_0x172d99 && !this.active) {
      console.log("开始录制");
      this.recording = true;
      this.videoTime = 0;
      this.recorder.start();
    }
  };
  _ctor.prototype.stop = function () {
    if (_0x172d99 && !this.active && this.recorder) {
      console.log("结束录制");
      this.recorder.stop();
    }
  };
  _ctor.prototype.pause = function () {
    _0x172d99 && !this.active && this.recorder && this.recorder.pause();
  };
  _ctor.prototype.resume = function () {
    _0x172d99 && !this.active && this.recorder && this.recorder.resume();
  };
  _ctor.prototype.initGameRecorderManager = function () {
    var _AK = this;
    if (_0x172d99 && !this.active) {
      this.recorder = _0x172d99.getGameRecorder();
      this.recorder.onStop(function (p0) {
        _AK.onStop(p0);
      });
    }
  };
  _ctor.prototype.onStop = function (p0) {
    this.recording = false;
    this.videoPath = "";
    this.getVideo = false;
    this.videoPath = p0.videoPath;
    console.log("onStop", this.videoTime, p0.videoPath);
  };
  return _ctor;
}();
exports.OPPORecorder = exp_OPPORecorder;