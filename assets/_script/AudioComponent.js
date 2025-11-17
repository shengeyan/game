var _0x41a8f;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AudioComponent = undefined;
var $9GameUser = require("GameUser");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_AudioComponent = function (p0) {
  function _ctor() {
    var _QU = null !== p0 && p0.apply(this, arguments) || this;
    _QU.audiosClip = [];
    _QU._initAudio = false;
    _QU._audioNameArr = [];
    _QU._repeatAudioData = [];
    _QU._defaultAudioData = {
      id: -1,
      name: ""
    };
    _QU._currentAudioData = {
      id: -1,
      name: ""
    };
    return _QU;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype._initData = function () {
    this._audioNameArr = this._getAllAudioName(this.audiosClip);
    this._currentAudioData || (this._currentAudioData = this._defaultAudioData);
    this._repeatAudioData && (this._repeatAudioData = []);
    this._initAudio = true;
  };
  _ctor.prototype._getAllAudioName = function (p1) {
    var _bgJ = [];
    for (var _bho = 0; _bho < p1.length; _bho++) {
      _bgJ.push(p1[_bho].name);
    }
    return _bgJ;
  };
  _ctor.prototype.getClipByName = function (p1) {
    this._initAudio || this._initData();
    var _bmu = this._audioNameArr.indexOf(p1);
    if (-1 != _bmu) {
      return this.audiosClip[_bmu];
    } else {
      return null;
    }
  };
  _ctor.prototype.playAudioAsync = function (p1, p2, p3) {
    undefined === p2 && (p2 = false);
    undefined === p3 && (p3 = 1);
    this._initAudio || this._initData();
    if (!$9GameUser.GameUser.getInstance().audio) {
      return -1;
    }
    var _bvX = this._audioNameArr.indexOf(p1);
    var _bxg = -1;
    if (-1 != _bvX) {
      _bxg = cc.audioEngine.playEffect(this.audiosClip[_bvX], p2);
      cc.audioEngine.setVolume(_bxg, p3);
      cc.log("AudioComponent name = ", p1);
    } else {
      cc.error("播放音频失败,未找到 " + p1);
    }
    return _bxg;
  };
  _ctor.prototype.playAudio = function (p1, p2, p3) {
    undefined === p2 && (p2 = false);
    undefined === p3 && (p3 = 1);
    this._initAudio || this._initData();
    if (!$9GameUser.GameUser.getInstance().audio) {
      return -1;
    }
    var _bJN = this._audioNameArr.indexOf(p1);
    var _bKW = -1;
    if (-1 != _bJN) {
      _bKW = cc.audioEngine.playEffect(this.audiosClip[_bJN], p2);
      cc.audioEngine.setVolume(_bKW, p3);
      cc.log("AudioComponent name = ", p1);
      if (p2) {
        this._currentAudioData = this._defaultAudioData, this._repeatAudioData.push({
          id: _bKW,
          name: p1
        });
      } else {
        this._currentAudioData = {
          id: _bKW,
          name: p1
        };
      }
    } else {
      cc.error("播放音频失败,未找到 " + p1);
    }
    return _bKW;
  };
  _ctor.prototype.getDuration = function (p1) {
    return cc.audioEngine.getDuration(p1);
  };
  _ctor.prototype.stopCurrentAudio = function () {
    this.stop(this._currentAudioData.id);
  };
  _ctor.prototype.stop = function (p1) {
    if (this._initAudio) {
      cc.audioEngine.stopEffect(p1);
      for (var _ceJ = 0; _ceJ < this._repeatAudioData.length; _ceJ++) {
        if (p1 == this._repeatAudioData[_ceJ].id) {
          this._repeatAudioData.splice(_ceJ, 1);
          break;
        }
      }
    }
  };
  _ctor.prototype.stopRepeatAudioByName = function (p1) {
    if (this._initAudio) {
      var _clH = 0;
      for (var _cmn = null; _clH < this._repeatAudioData.length; _clH++) {
        if ((_cmn = this._repeatAudioData[_clH]).name == p1) {
          this.stop(_cmn.id);
          this._repeatAudioData.splice(_clH, 1);
          break;
        }
      }
    }
  };
  _ctor.prototype.stopRepeatAudio = function () {
    if (this._initAudio) {
      for (var _cuf = 0; _cuf < this._repeatAudioData.length; _cuf++) {
        this.stop(this._repeatAudioData[_cuf].id);
      }
      this._repeatAudioData = [];
    }
  };
  _ctor.prototype.pauseRepeatAudio = function () {
    if (this._initAudio) {
      for (var _czN = 0; _czN < this._repeatAudioData.length; _czN++) {
        cc.audioEngine.pauseEffect(this._repeatAudioData[_czN].id);
      }
    }
  };
  _ctor.prototype.resumeRepeatAudio = function () {
    if (this._initAudio) {
      for (var _cFd = 0; _cFd < this._repeatAudioData.length; _cFd++) {
        cc.audioEngine.resumeEffect(this._repeatAudioData[_cFd].id);
      }
    }
  };
  _ctor.prototype.pauseOrStopCurrentAudio = function (p1) {
    undefined === p1 && (p1 = false);
    if (this._initAudio) {
      var _cLG = this._currentAudioData.id;
      if (-1 != _cLG && cc.audioEngine.getCurrentTime(_cLG) < cc.audioEngine.getDuration(_cLG)) {
        if (p1) {
          cc.audioEngine.stopEffect(_cLG);
        } else {
          cc.audioEngine.pauseEffect(_cLG);
        }
      }
      p1 && (this._currentAudioData = this._defaultAudioData);
    }
  };
  _ctor.prototype.resumeCurrentAudio = function () {
    if (this._initAudio) {
      var _cVw = this._currentAudioData.id;
      -1 != _cVw && cc.audioEngine.AudioState.PAUSED == cc.audioEngine.getState(_cVw) && cc.audioEngine.resumeEffect(_cVw);
    }
  };
  _ctor.prototype.stopAllAudio = function () {
    this._initAudio && this.stopRepeatAudio();
    this.pauseOrStopCurrentAudio(true);
    this._initAudio = false;
  };
  cc__decorate([ccp_property([cc.AudioClip])], _ctor.prototype, "audiosClip", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.AudioComponent = exp_AudioComponent;