Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LocalStorageUtils = undefined;
var $9Instance = require("Instance");
var $9TypeUtils = require("TypeUtils");
var exp_LocalStorageUtils = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.setItem = function (p0, p1) {
    cc.sys.localStorage.setItem(p0, p1);
  };
  _ctor.prototype.getItem = function (p0, p1) {
    var _mB = this._getData(p0, p1);
    if ("boolean" == typeof p1) {
      _mB = this._toBoolean(_mB, p1);
    } else if ("number" == typeof p1) {
      _mB = this._toNumber(_mB, p1);
    } else if ($9TypeUtils.TypeUtils.isMap(p1)) {
      _mB = this._toMap(_mB, p1);
    } else {
      "object" == typeof p1 && (_mB = this._toJSON(_mB, p1));
    }
    return _mB;
  };
  _ctor.prototype.clearItem = function () {
    cc.sys.localStorage.clear();
  };
  _ctor.prototype._getData = function (p0, p1) {
    var _zK = cc.sys.localStorage.getItem(p0);
    null !== _zK && "null" !== _zK && "" !== _zK || null == p1 || (_zK = p1);
    return _zK;
  };
  _ctor.prototype._toBoolean = function (p0, p1) {
    if ("boolean" == typeof p0) {
      return p0;
    } else {
      if (null == p0 || "" == p0) {
        return p1;
      } else {
        return "false" != p0 && ("true" == p0 || undefined);
      }
    }
  };
  _ctor.prototype._toNumber = function (p0, p1) {
    if ("" === p0) {
      return p1;
    }
    var _Nh = Number(p0);
    if (isNaN(_Nh)) {
      return p1;
    } else {
      return _Nh;
    }
  };
  _ctor.prototype._toMap = function (p0, p1) {
    return $9TypeUtils.TypeUtils.obj2Map(p0) || p1;
  };
  _ctor.prototype._toJSON = function (p0, p1) {
    try {
      var _Us = JSON.parse(p0);
      if ("object" == typeof _Us && _Us) {
        if ($9TypeUtils.TypeUtils.isObj(p1) == $9TypeUtils.TypeUtils.isObj(_Us)) {
          return _Us;
        } else {
          if ($9TypeUtils.TypeUtils.isObj(p1)) {
            return $9TypeUtils.TypeUtils.arr2Obj(_Us);
          } else {
            return _Us;
          }
        }
      } else {
        return p1;
      }
    } catch (_0x99e706) {
      return p1;
    }
  };
  return _ctor;
}();
exports.LocalStorageUtils = exp_LocalStorageUtils;