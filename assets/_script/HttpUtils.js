var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HttpCode = exports.HttpUtils = undefined;
var _0x108597;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_HttpUtils = function () {
  function _ctor() {}
  _ctor.doGet = function (p0, p1, p2, p3, p4) {
    if (p2) {
      -1 == p0.indexOf("?") && (p0 += "?");
      p0 += this.getQueryString(p2);
    }
    this.doHttp(p0, p1, null, "GET", p3, p4);
  };
  _ctor.doPost = function (p0, p1, p2, p3, p4) {
    this.doHttp(p0, p1, p2, "POST", p3, p4);
  };
  _ctor.doDownload = function () {};
  _ctor.doHttp = function (p0, p1, p2, p3, p4, p5) {
    var _MF = new XMLHttpRequest();
    _MF.responseType = "text";
    if (-1 !== p0.indexOf("v1/dygame/getUserData")) {
      _MF.timeout = this.timeout.userData;
    } else {
      _MF.timeout = this.timeout.other;
    }
    _MF.onreadystatechange = this.onReadyStateChange.bind(this, _MF, p5);
    _MF.ontimeout = this.onTimeout.bind(this, _MF, p0, p5);
    _MF.onerror = this.onError.bind(this, _MF, p0, p5);
    _MF.onabort = this.onAbort.bind(this, _MF, p0, p5);
    _MF.open(p3, p0, true);
    p1 && this.setHttpHeaders(_MF, p1);
    this.setHttpHeaders(_MF, {
      "content-type": "raw"
    });
    if (p2 && "object" == typeof p2) {
      _MF.send(JSON.stringify(p2));
    } else {
      _MF.send(null);
    }
  };
  _ctor.onReadyStateChange = function (p0, p1) {
    var _bgK;
    if (4 === p0.readyState && p0.status >= 200 && p0.status < 300) {
      _0x108597.kUnknown;
      _bgK = JSON.parse(p0.responseText);
      this.notifyCallback(p1, true, _bgK);
      this.removeXhrEvent(p0);
    }
  };
  _ctor.onTimeout = function (p0, p1, p2) {
    cc.warn(p1 + ", request onTimeout");
    this.notifyCallback(p2, false, "request onTimeout");
    this.removeXhrEvent(p0);
  };
  _ctor.onError = function (p0, p1, p2) {
    cc.warn(p1 + ", request onError");
    this.notifyCallback(p2, false, "request onError " + p0.responseText);
    this.removeXhrEvent(p0);
  };
  _ctor.onAbort = function (p0, p1, p2) {
    cc.warn(p1 + ", request onAbort");
    this.notifyCallback(p2, false, "request onAbort");
    this.removeXhrEvent(p0);
  };
  _ctor.removeXhrEvent = function (p0) {
    p0.ontimeout = null;
    p0.onerror = null;
    p0.onabort = null;
    p0.onreadystatechange = null;
  };
  _ctor.notifyCallback = function (p0, p1, p2) {
    p0 && p0(p1, p2);
  };
  _ctor.setHttpHeaders = function (p0, p1) {
    p0.setRequestHeader("Content-Type", "application/json");
    for (var _bJx in p1) {
      p0.setRequestHeader(_bJx, p1[_bJx]);
    }
  };
  _ctor.getQueryString = function (p0) {
    var _bMP = [];
    for (var _bNu in p0) {
      _bMP.push(_bNu + "=" + p0[_bNu]);
    }
    return _bMP.join("&");
  };
  _ctor.timeout = {
    userData: 1e4,
    other: 3e3
  };
  return cc__decorate([ccp_ccclass], _ctor);
}();
exports.HttpUtils = exp_HttpUtils;
(function (p0) {
  p0[p0.kSuccess = 0] = "kSuccess";
  p0[p0.kTimeout = 1e4] = "kTimeout";
  p0[p0.kUnknown = 10001] = "kUnknown";
  p0[p0.kSessionTimeout = -8] = "kSessionTimeout";
  p0[p0.kIAmInBlocklist = -3013] = "kIAmInBlocklist";
  p0[p0.kUserIsInMyBlocklist = -3014] = "kUserIsInMyBlocklist";
})(_0x108597 = exports.HttpCode || (exports.HttpCode = {}));