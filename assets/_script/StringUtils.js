Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.StringUtils = undefined;
var $9Instance = require("Instance");
var $9TypeUtils = require("TypeUtils");
var exp_StringUtils = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.uuid = function () {
    var _jq = [];
    for (var _jV = 0; _jV < 32; _jV++) {
      _jq[_jV] = "0123456789abcdef".substr(Math.floor(16 * Math.random()), 1);
    }
    _jq[14] = "4";
    _jq[19] = "0123456789abcdef".substr(3 & _jq[19] | 8, 1);
    _jq[8] = _jq[13] = _jq[18] = _jq[23];
    return _jq.join("");
  };
  _ctor.prototype.isStrHead = function (p0, p1) {
    return this.slice(p0, 0, p1.length) == p1;
  };
  _ctor.prototype.isStrHeadIgnoreCase = function (p0, p1) {
    return this.slice(p0, 0, p1.length).toLowerCase() == p1.toLowerCase();
  };
  _ctor.prototype.small = function (p0) {
    return p0.small();
  };
  _ctor.prototype.slice = function (p0, p1, p2) {
    return p0.slice(p1, p2);
  };
  _ctor.prototype.sub = function (p0, p1, p2) {
    return p0.slice(p1, p2);
  };
  _ctor.prototype.compareVersions = function (p0, p1) {
    var _FQ = p0.split(".").map(Number);
    var _GU = p1.split(".").map(Number);
    for (var _Id = 0; _Id < Math.max(_FQ.length, _GU.length); _Id++) {
      var _JZ = _FQ[_Id] || 0;
      var _KY = _GU[_Id] || 0;
      if (_JZ < _KY) {
        return -1;
      }
      if (_JZ > _KY) {
        return 1;
      }
    }
    return 0;
  };
  _ctor.prototype.padWithZeros = function (p0, p1) {
    undefined === p1 && (p1 = 2);
    return String(p0).padStart(p1, "0");
  };
  _ctor.prototype.strToArr = function (p0) {
    var _TQ = [];
    if ($9TypeUtils.TypeUtils.isNumber(p0)) {
      _TQ.push(Number(p0));
      return _TQ;
    }
    if (p0) {
      var _Xp = String(p0).match(/\d+/g);
      if (_Xp) {
        for (var _Za = 0; _Za < _Xp.length; _Za++) {
          _TQ.push(parseInt(_Xp[_Za]));
        }
      }
    }
    return _TQ;
  };
  _ctor.prototype.strCutOneArray = function (p0, p1) {
    var _beg = "";
    if ("string" == typeof p0) {
      _beg = p0;
    } else {
      "number" == typeof p0 && (_beg = p0.toString());
    }
    return _beg.split(p1);
  };
  _ctor.prototype.strCutTwoArray = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = false);
    var _blN = "";
    if ("string" == typeof p0) {
      _blN = p0;
    } else {
      "number" == typeof p0 && (_blN = p0.toString());
    }
    var _bpD = [];
    var _bqd = _blN.split(p1);
    var _brb = 0;
    for (var _brF = _bqd.length; _brb < _brF; _brb++) {
      var _bth = _bqd[_brb].split(p2);
      _bpD.push(_bth);
    }
    p3 && 1 == _bpD.length && (_bpD = _bpD[0]);
    if (_blN.indexOf(p1) < 0 && _blN.indexOf(p2) < 0) {
      return _blN;
    } else {
      return _bpD;
    }
  };
  _ctor.prototype.strCut = function (p0, p1) {
    if (p0.length > p1) {
      return p0.slice(0, p1) + "...";
    } else {
      return p0;
    }
  };
  return _ctor;
}();
exports.StringUtils = exp_StringUtils;