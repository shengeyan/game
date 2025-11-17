Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WXRecorder = undefined;
var $9Instance = require("Instance");
var _0x48a85d = window.wx;
var exp_WXRecorder = function () {
  function _ctor() {
    this.recorder = null;
    this.videoPath = null;
    this.getVideo = false;
    this.videoTime = 0;
    this.recording = false;
    this.active = !_0x48a85d || "devtools" == _0x48a85d.getSystemInfoSync().platform;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.initGameRecorderManager = function () {
    var _ob = this;
    if (_0x48a85d && !this.active) {
      this.recorder = _0x48a85d.getGameRecorder();
      this.recorder.on("stop", function (p0) {
        console.log("对局回放时长: " + p0.duration);
        _ob.onStop(p0);
      });
    }
  };
  _ctor.prototype.start = function () {
    if (_0x48a85d && !this.active && this.recorder && this.recorder.isFrameSupported()) {
      console.log("开始录制");
      this.recording = true;
      this.videoTime = 0;
      this.recorder.start();
    }
  };
  _ctor.prototype.stop = function () {
    if (_0x48a85d && !this.active && this.recorder && this.recorder.isFrameSupported()) {
      console.log("结束录制");
      this.recorder.stop();
    }
  };
  _ctor.prototype.pause = function () {
    _0x48a85d && !this.active && this.recorder && this.recorder.isFrameSupported() && this.recorder.pause();
  };
  _ctor.prototype.resume = function () {
    _0x48a85d && !this.active && this.recorder && this.recorder.isFrameSupported() && this.recorder.resume();
  };
  _ctor.prototype.onStop = function (p0) {
    this.recording = false;
    this.videoPath = "";
    this.getVideo = false;
    this.videoPath = p0.videoPath;
    console.log("onStop", this.videoTime, p0.videoPath);
  };
  _ctor.prototype.shareAppMessage = function () {
    console.log("shareAppMessage", this.active, this.recording);
    _0x48a85d.operateGameRecorderVideo && _0x48a85d.operateGameRecorderVideo();
  };
  return _ctor;
}();
exports.WXRecorder = exp_WXRecorder;