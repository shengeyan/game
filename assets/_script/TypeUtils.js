Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TypeUtils = undefined;
var exp_TypeUtils = function () {
  function _ctor() {}
  _ctor.deepCopy = function (p0) {
    if (null == p0 || "object" != typeof p0) {
      return p0;
    }
    var _hK = null;
    if (p0 instanceof Date) {
      (_hK = new Date()).setTime(p0.getTime());
      return _hK;
    }
    if (p0 instanceof Array) {
      _hK = [];
      var _mc = 0;
      for (var _mI = p0.length; _mc < _mI; _mc++) {
        _hK[_mc] = this.deepCopy(p0[_mc]);
      }
      return _hK;
    }
    if (p0 instanceof Object) {
      _hK = {};
      for (var _rJ in p0) {
        p0.hasOwnProperty(_rJ) && (_hK[_rJ] = this.deepCopy(p0[_rJ]));
      }
      return _hK;
    }
    console.warn("不支持的类型：" + _hK);
  };
  _ctor.copy = function (p0) {
    return JSON.parse(JSON.stringify(p0));
  };
  _ctor.isRealNull = function (p0) {
    return null == p0;
  };
  _ctor.isAllNull = function (p0) {
    return null == p0 || "" === p0;
  };
  _ctor.isNumber = function (p0) {
    return null != p0 && p0.constructor === Number;
  };
  _ctor.isString = function (p0) {
    return null != p0 && p0.constructor === String;
  };
  _ctor.isBool = function (p0) {
    return null != p0 && p0.constructor === Boolean;
  };
  _ctor.isFunction = function (p0) {
    return null != p0 && p0.constructor === Function;
  };
  _ctor.isObj = function (p0) {
    return null != p0 && p0.constructor === Object;
  };
  _ctor.isMap = function (p0) {
    return null != p0 && p0.constructor === Map;
  };
  _ctor.isArray = function (p0) {
    return null != p0 && p0.constructor === Array;
  };
  _ctor.isNotEmptyArray = function (p0) {
    return null != p0 && p0.constructor === Array && p0.length > 0;
  };
  _ctor.isEmptyArray = function (p0) {
    return null != p0 && p0.constructor === Array && 0 === p0.length;
  };
  _ctor.isType = function (p0, p1) {
    return null != p0 && p0 instanceof p1;
  };
  _ctor.obj2Map = function (p0) {
    if (this.isMap(p0)) {
      return p0;
    }
    var _bdb = new Map();
    if ("{}" == p0 || "" == p0) {
      return _bdb;
    }
    this.isObj(p0) || (p0 = JSON.parse(p0));
    var _bgE = 0;
    for (var _bhi = Object.keys(p0); _bgE < _bhi.length; _bgE++) {
      var _biX = _bhi[_bgE];
      _bdb.set(_biX, p0[_biX]);
    }
    return _bdb;
  };
  _ctor.map2Obj = function (p0) {
    if (this.isObj(p0)) {
      return p0;
    }
    var _bnS = new Object();
    if (this.isMap(p0)) {
      var _bpn = 0;
      for (var _bpT = p0.keys(); _bpn < _bpT.length; _bpn++) {
        var _brE = _bpT[_bpn];
        _bnS[_brE] = p0.get(_brE);
      }
    }
    return _bnS;
  };
  _ctor.arr2Obj = function (p0) {
    if (this.isObj(p0)) {
      return p0;
    }
    var _bwM = new Object();
    if (this.isArray(p0)) {
      for (var _byo = 0; _byo < p0.length; _byo++) {
        _bwM[_byo] = p0[_byo];
      }
    }
    return _bwM;
  };
  return _ctor;
}();
exports.TypeUtils = exp_TypeUtils;