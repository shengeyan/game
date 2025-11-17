Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TimeUtils = exports.OverTimeRecorder = undefined;
var $9StringUtils = require("StringUtils");
var exp_OverTimeRecorder = function () {
  function _ctor(p0) {
    this._breakTime = null;
    this._curTime = null;
    this._breakTime = p0;
    this._curTime = null;
  }
  _ctor.prototype.mark = function () {
    var _jM = exp_TimeUtils.getTimeSec();
    if (null == this._curTime) {
      this._curTime = _jM;
      return false;
    }
    var _mC = _jM - this._curTime;
    this._curTime = _jM;
    return _mC > this._breakTime;
  };
  _ctor.prototype.clear = function () {
    this._curTime = null;
  };
  return _ctor;
}();
exports.OverTimeRecorder = exp_OverTimeRecorder;
var exp_TimeUtils = function () {
  function _0x2fb216() {}
  _0x2fb216.getTime = function () {
    return new Date().getTime();
  };
  _0x2fb216.getTimeSec = function () {
    return this.getTime() / 1e3;
  };
  _0x2fb216.getTimeMill = function () {
    return this.getTime();
  };
  _0x2fb216.getTotalTimeSec = function () {
    return cc.director.getTotalTime() / 1e3;
  };
  _0x2fb216.getTotalTimeMill = function () {
    return cc.director.getTotalTime();
  };
  _0x2fb216.isPassTime = function (p0, p1) {
    return this.getTime() - p0 > 1e3 * p1;
  };
  _0x2fb216.isSameDay = function (p0, p1) {
    return new Date(p0).toDateString() == new Date(p1).toDateString();
  };
  _0x2fb216.getDiffStdDay = function (p0, p1) {
    return Math.floor(p1 / 86400) - Math.floor(p0 / 86400);
  };
  _0x2fb216.getDiffDay = function (p0, p1) {
    var _KU = Math.floor(p0 / 864e5);
    var _LV = Math.floor(p1 / 864e5);
    return Math.abs(_KU - _LV);
  };
  _0x2fb216.formatDate = function (p0, p1) {
    undefined === p1 && (p1 = "yyyy-MM-dd hh:mm:ss");
    var _Qy = {
      "M+": p0.getMonth() + 1,
      "d+": p0.getDate(),
      "h+": p0.getHours(),
      "m+": p0.getMinutes(),
      "s+": p0.getSeconds(),
      "q+": Math.floor((p0.getMonth() + 3) / 3),
      S: p0.getMilliseconds()
    };
    /(y+)/.test(p1) && (p1 = p1.replace(RegExp.$1, (p0.getFullYear() + "").substr(4 - RegExp.$1.length)));
    for (var _Zp in _Qy) {
      new RegExp("(" + _Zp + ")").test(p1) && (p1 = p1.replace(RegExp.$1, 1 == RegExp.$1.length ? _Qy[_Zp] : ("00" + _Qy[_Zp]).substr(("" + _Qy[_Zp]).length)));
    }
    return p1;
  };
  _0x2fb216.getTimeShowLab = function (p0, p1, p2) {
    undefined === p1 && (p1 = "hh:mm:ss");
    undefined === p2 && (p2 = false);
    p0 = Math.floor(p0);
    var _bjA = Math.floor(p0 / 3600);
    var _bkA = Math.floor((p0 - 3600 * _bjA) / 60);
    var _blT = Math.floor(p0 % 60);
    var _bmR = $9StringUtils.StringUtils.getInstance().padWithZeros(_bjA);
    var _bow = $9StringUtils.StringUtils.getInstance().padWithZeros(_bkA);
    var _bqb = $9StringUtils.StringUtils.getInstance().padWithZeros(_blT);
    p2 && _bjA <= 0 && (p1 = p1.substring(p1.indexOf(_bkA <= 0 ? "ss" : "mm")));
    return p1.replace("hh", _bmR).replace("mm", _bow).replace("ss", _bqb);
  };
  _0x2fb216.getMinToSecond = function (p0) {
    var _bxb = Math.floor(p0 / 6e4);
    var _bya = Math.floor(p0 / 1e3 % 60);
    return this.repair0(_bxb) + "分:" + this.repair0(_bya) + "秒";
  };
  _0x2fb216.formatSecond = function (p0) {
    var _bBK = Math.floor(p0 / 60);
    var _bCI = Math.floor(p0 % 60);
    return this.repair0(_bBK) + ":" + this.repair0(_bCI);
  };
  _0x2fb216.getMinSecMs = function (p0) {
    var _bGe = Math.floor(p0 / 6e4);
    var _bHd = Math.floor(p0 / 1e3 % 60);
    var _bIh = Math.floor(p0 % 1e3);
    return this.repair0(_bGe) + ":" + this.repair0(_bHd) + ":" + this.repair0(_bIh);
  };
  _0x2fb216.repair0 = function (p0) {
    if ((p0 + "").length > 1) {
      return p0 + "";
    } else {
      return "0" + p0;
    }
  };
  _0x2fb216.areNotInSameWeek = function (p0, p1, p2) {
    undefined === p2 && (p2 = false);
    var _bRm = p2 ? 1e3 * p1 : p1;
    var _bSx = new Date(p2 ? 1e3 * p0 : p0);
    var _bTS = new Date(_bRm);
    var _bUJ = _0x2fb216.getISOWeek(_bSx);
    var _bVM = _bUJ.year;
    var _bWy = _bUJ.week;
    var _bXk = _0x2fb216.getISOWeek(_bTS);
    var _bYn = _bXk.year;
    var _bYZ = _bXk.week;
    return _bVM !== _bYn || _bWy !== _bYZ;
  };
  _0x2fb216.getISOWeek = function (p0) {
    var _ccd = new Date(p0);
    _ccd.setHours(0, 0, 0, 0);
    _ccd.setDate(_ccd.getDate() + 3 - (_ccd.getDay() + 6) % 7);
    var _cfj = new Date(_ccd.getFullYear(), 0, 1);
    var _cgu = Math.ceil(((_ccd.getTime() - _cfj.getTime()) / 864e5 + 1) / 7);
    return {
      year: _ccd.getFullYear(),
      week: _cgu
    };
  };
  _0x2fb216.getDaysUntilNextMonday = function () {
    return [1, 7, 6, 5, 4, 3, 2][new Date().getDay()];
  };
  return _0x2fb216;
}();
exports.TimeUtils = exp_TimeUtils;