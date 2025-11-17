Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EventManager = undefined;
var $9Instance = require("Instance");
var _0x313cbd = function _0x313cbd(p0, p1, p2) {
  undefined === p2 && (p2 = false);
  this.isOnce = false;
  this.target = null;
  this["function"] = null;
  this.target = p0;
  this["function"] = p1;
  this.isOnce = p2;
};
var exp_EventManager = function () {
  function _ctor() {
    this.events = new Map();
    this.pauseNames = new Map();
    this.pause = false;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.hasEvent = function (p0) {
    return this.events.has(p0);
  };
  _ctor.prototype.regisEvent = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = false);
    cc.log("注册监听 =====>>>>> ", p0);
    this.hasEvent(p0) || this.events.set(p0, new Array());
    this.events.get(p0).push(new _0x313cbd(p2, p1, p3));
  };
  _ctor.prototype.postEvent = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (!this.pause && 1 != this.pauseNames[p0]) {
      var _BY = this.events.get(p0);
      var _CY = null;
      if (_BY) {
        for (var _Ei = 0; _Ei < _BY.length;) {
          if (_CY = _BY[_Ei]) {
            try {
              _CY["function"].call(_CY.target, p1);
              if (_CY.isOnce) {
                _BY.splice(_Ei, 1);
                _Ei--;
              }
            } catch (_0x570abd) {
              cc.log(_0x570abd.message);
              cc.log(_0x570abd.stack.toString());
            }
          }
          _Ei++;
        }
      }
    }
  };
  _ctor.prototype.removeEvent = function (p0, p1, p2) {
    var _QG = this.events.get(p0);
    if (_QG) {
      var _Sd = true;
      var _SH = null;
      for (var _Tq = 0; _Tq < _QG.length; _Tq++) {
        if ((_SH = _QG[_Tq]) && _SH.target === p2 && _SH["function"] === p1) {
          _QG[_Tq] = null;
          cc.log("删除监听 =====>>>>> ", p0);
        } else {
          _Sd = false;
        }
      }
      _Sd && this.events["delete"](p0);
    }
  };
  _ctor.prototype.pauseAll = function () {
    this.pause = true;
  };
  _ctor.prototype.pauseEvent = function (p0) {
    this.pauseNames[p0] = 1;
  };
  _ctor.prototype.resumeEvent = function (p0) {
    this.pauseNames[p0] = 0;
  };
  _ctor.prototype.resumeAll = function () {
    this.pause = false;
    this.pauseNames.clear();
  };
  return _ctor;
}();
exports.EventManager = exp_EventManager;