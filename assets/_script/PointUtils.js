Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PointUtils = undefined;
var exp_PointUtils = function () {
  function _ctor() {}
  _ctor.angle2Radian = function (p0) {
    return p0 / 180 * Math.PI;
  };
  _ctor.radian2Angle = function (p0) {
    return 180 / Math.PI * p0;
  };
  _ctor.getAngleByVector = function (p0) {
    return 180 * Math.atan2(p0.y, p0.x) / Math.PI;
  };
  _ctor.getUnitVectorByAngle = function (p0) {
    p0 = this.angle2Radian(p0);
    return cc.v2(Math.cos(p0), Math.sin(p0));
  };
  _ctor.getVectorByAngleAndLen = function (p0, p1) {
    return this.extendVector(this.angle2VectorUnit(p0), p1);
  };
  _ctor.getVectorByAngle = function (p0, p1, p2) {
    var _tj = this.angle2Radian(p1);
    return cc.v2(p0.x + p2 * Math.cos(_tj), p0.y + p2 * Math.sin(_tj));
  };
  _ctor.getVector = function (p0, p1) {
    return p1.sub(p0);
  };
  _ctor.createVectorByRadian = function (p0) {
    return cc.v2(Math.cos(p0), Math.sin(p0));
  };
  _ctor.angle2VectorUnit = function (p0) {
    var _Cf = this.angle2Radian(p0);
    return cc.v2(Math.cos(_Cf), Math.sin(_Cf));
  };
  _ctor.extendVector = function (p0, p1) {
    return cc.v2(p0.x * p1, p0.y * p1);
  };
  _ctor.extendVectorToLen = function (p0, p1) {
    return this.vectorToVectorUnit(p0).scaleSelf(cc.v2(p1, p1));
  };
  _ctor.vectorToVectorUnit = function (p0) {
    var _Lt = p0.mag();
    return cc.v2(p0.x / _Lt, p0.y / _Lt);
  };
  _ctor.calSimpleDistance = function (p0, p1) {
    return this.getVector(p0, p1).lengthSqr();
  };
  _ctor.calMidPoint = function (p0) {
    var _Rm = 0;
    var _RL = 0;
    var _Sk = null;
    var _SM = p0.length;
    for (var _TF = 0; _TF < _SM; _TF++) {
      _Rm += (_Sk = p0[_TF]).x;
      _RL += _Sk.y;
    }
    return cc.v2(_Rm / _SM, _RL / _SM);
  };
  _ctor.getMaxRectFromPointList = function (p0) {
    var _Zt = Number.MAX_SAFE_INTEGER;
    var _bao = Number.MAX_SAFE_INTEGER;
    var _bbj = Number.MIN_SAFE_INTEGER;
    var _bce = Number.MIN_SAFE_INTEGER;
    var _bcZ = null;
    var _bdB = 0;
    var _bea = 0;
    for (var _beD = 0; _beD < p0.length; _beD++) {
      _Zt = (_bdB = (_bcZ = p0[_beD]).x) < _Zt ? _bdB : _Zt;
      _bao = (_bea = _bcZ.y) < _bao ? _bea : _bao;
      _bbj = _bdB > _bbj ? _bdB : _bbj;
      _bce = _bea > _bce ? _bea : _bce;
    }
    return cc.Rect.fromMinMax(cc.v2(_Zt, _bao), cc.v2(_bbj, _bce));
  };
  _ctor.getCirclePointsList = function (p0, p1, p2) {
    var _bpJ = [];
    var _bqj = 0;
    for (var _bqN = 0; _bqN < p2; _bqN++) {
      _bqj = 2 * Math.PI * _bqN / p2;
      _bpJ.push(cc.v2(p0.x + p1 * Math.cos(_bqj), p0.y + p1 * Math.sin(_bqj)));
    }
    return _bpJ;
  };
  _ctor.isSameDirection = function (p0, p1) {
    return p0.dot(p1) > 0;
  };
  _ctor.getCurPosPercent = function (p0, p1, p2) {
    var _bzX = p2.x - p1.x;
    var _bAU = p2.y - p1.y;
    var _bBR = "none";
    var _bCv = 0;
    if (0 == _bzX && 0 != _bAU) {
      _bBR = "y";
    } else if (0 != _bzX && 0 == _bAU) {
      _bBR = "x";
    } else {
      0 != _bzX && 0 != _bAU && (_bBR = "any");
    }
    if ("none" != _bBR) {
      switch (_bBR) {
        case "x":
          _bCv = (p0.x - p1.x) / _bzX;
          break;
        case "y":
          _bCv = (p0.y - p1.y) / _bAU;
          break;
        case "any":
          _bCv = Math.min((p0.x - p1.x) / _bzX, (p0.y - p1.y) / _bAU);
      }
      return _bCv;
    }
    cc.error("getCurPosPercent - direction为none");
  };
  _ctor.getAngle = function (p0, p1) {
    var _bSr = p1.x - p0.x;
    var _bTo = p1.y - p0.y;
    return -180 * cc.v2(_bSr, _bTo).signAngle(cc.v2(1, 0)) / Math.PI;
  };
  return _ctor;
}();
exports.PointUtils = exp_PointUtils;