Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TTRecorder = undefined;
var $9Instance = require("Instance");
var $9GameConfig = require("GameConfig");
var $9ToastManager = require("ToastManager");
var _0x409402 = window.tt;
var exp_TTRecorder = function () {
  function _ctor() {
    this.recorder = null;
    this.videoPath = null;
    this.getVideo = false;
    this.videoTime = 0;
    this.recording = false;
    this.active = !_0x409402 || "devtools" == _0x409402.getSystemInfoSync().appName;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.start = function () {
    if (_0x409402 && !this.active) {
      console.log("开始录制");
      this.recording = true;
      this.videoTime = 0;
      this.recorder.start();
    }
  };
  _ctor.prototype.initGameRecorderManager = function () {
    var _uE = this;
    if (_0x409402 && !this.active) {
      this.recorder = _0x409402.getGameRecorderManager();
      this.recorder.onStop(function (p0) {
        _uE.onStop(p0);
      });
      this.recorder.onError(function (p0) {
        console.log("录屏发生错误", p0.errMsg);
      });
    }
  };
  _ctor.prototype.onStop = function (p0) {
    this.recording = false;
    var _Dj = this;
    this.videoPath = "";
    this.getVideo = false;
    this.videoPath = p0.videoPath;
    console.log("onStop", this.videoTime, p0.videoPath);
    if (this.videoTime > 0) {
      this.recorder.clipVideo({
        path: p0.videoPath,
        timeRange: [3, 0],
        success(p1) {
          _Dj.videoPath = p1.videoPath;
          console.log("videoPath", _Dj.videoPath);
          _Dj.getVideo && console.log(p1.videoPath);
        }
      });
    } else {
      this.recorder.clipVideo({
        path: p0.videoPath,
        timeRange: [30, 0],
        success(p1) {
          _Dj.videoPath = p1.videoPath;
          _Dj.getVideo && console.log(p1.videoPath);
        }
      });
    }
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    console.log("shareAppMessage", this.active, this.recording);
    if (_0x409402 && !this.active) {
      if (this.recording) {
        p0 && p0.fail();
      } else {
        if ("" == this.videoPath) {
          p0 && p0.fail();
          return void (this.getVideo = true);
        }
        var _bbL = {
          videoPath: this.videoPath,
          videoTopics: $9GameConfig.GameConfig.videoTopics,
          withVideoId: true
        };
        console.log("extra", _bbL);
        _0x409402.shareAppMessage({
          channel: "video",
          extra: _bbL,
          success(p1) {
            console.log("分享视频成功", p1);
            p0 && p0.success();
          },
          fail(p1) {
            if ("shareAppMessage:cancel" == p1.errMsg || "shareAppMessage:fail internal error Share error" == p1.errMsg) {
              console.log("分享视频失败", p1);
              $9ToastManager.ToastManager.getInstance().show("分享视频失败");
            } else {
              console.log("分享视频失败", p1);
              $9ToastManager.ToastManager.getInstance().show("录屏时间少于 3 秒，无法分享");
            }
            p0 && p0.fail();
          }
        });
      }
    } else {
      p0 && p0.success();
    }
  };
  _ctor.prototype.stop = function () {
    if (_0x409402 && !this.active) {
      console.log("结束录制");
      this.recorder.stop();
    }
  };
  _ctor.prototype.pause = function () {
    _0x409402 && !this.active && this.recorder.pause();
  };
  _ctor.prototype.resume = function () {
    _0x409402 && !this.active && this.recorder.resume();
  };
  return _ctor;
}();
exports.TTRecorder = exp_TTRecorder;