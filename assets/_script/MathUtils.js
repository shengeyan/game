Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MathUtils = undefined;
var exp_MathUtils = function () {
  function _ctor() {}
  _ctor.getAngle = function (p0) {
    return 180 * p0 / Math.PI;
  };
  _ctor.calculateTriangleSides = function (p0, p1, p2) {
    var _is = p0 * (Math.PI / 180);
    var _jr = {
      hypotenuse: p1 / (p2 ? Math.cos(_is) : Math.sin(_is))
    };
    if (p2) {
      _jr.opposite = p1 * Math.tan(_is);
    } else {
      _jr.adjacent = p1 / Math.tan(_is);
    }
    return _jr;
  };
  _ctor.calculateRightTriangleSides = function (p0, p1) {
    var _rb = p0 * (Math.PI / 180);
    return {
      opposite: p1 * Math.sin(_rb),
      adjacent: p1 * Math.cos(_rb)
    };
  };
  _ctor.getBezierCutAngle = function (p0, p1, p2, p3) {
    var _wo = 2 * (p0.x * (p3 - 1) + p1.x * (1 - 2 * p3) + p2.x * p3);
    var _yF = 2 * (p0.y * (p3 - 1) + p1.y * (1 - 2 * p3) + p2.y * p3);
    return _ctor.getAngle(Math.atan2(_yF, _wo));
  };
  _ctor.getBezierPoint = function (p0, p1, p2, p3, p4) {
    var _Em = p4 || {
      x: 0,
      y: 0
    };
    var _FH = 1 - p3;
    _Em.x = _FH * _FH * p0.x + 2 * p3 * _FH * p1.x + p3 * p3 * p2.x;
    _Em.y = _FH * _FH * p0.y + 2 * p3 * _FH * p1.y + p3 * p3 * p2.y;
    return _Em;
  };
  _ctor.getBezier3Point = function (p0, p1, p2, p3, p4, p5) {
    var _Or = p5 || {
      x: 0,
      y: 0
    };
    var _PM = 3 * (p1.x - p0.x);
    var _QP = 3 * (p1.y - p0.y);
    var _RS = 3 * (p2.x - p1.x) - _PM;
    var _Th = 3 * (p2.y - p1.y) - _QP;
    var _Uw = p3.x - p0.x - _PM - _RS;
    var _VR = p3.y - p0.y - _QP - _Th;
    _Or.x = _Uw * p4 * p4 * p4 + _RS * p4 * p4 + _PM * p4 + p0.x;
    _Or.y = _VR * p4 * p4 * p4 + _Th * p4 * p4 + _QP * p4 + p0.y;
    return _Or;
  };
  _ctor.getBezier3CutAngle = function (p0, p1, p2, p3, p4) {
    var _bfl = 3 * p0.x * (1 - p4) * (1 - p4) * -1 + 3 * p1.x * ((1 - p4) * (1 - p4) + 2 * p4 * (1 - p4) * -1) + 3 * p2.x * (2 * p4 * (1 - p4) + p4 * p4 * -1) + 3 * p3.x * p4 * p4;
    var _bkZ = 3 * p0.y * (1 - p4) * (1 - p4) * -1 + 3 * p1.y * ((1 - p4) * (1 - p4) + 2 * p4 * (1 - p4) * -1) + 3 * p2.y * (2 * p4 * (1 - p4) + p4 * p4 * -1) + 3 * p3.y * p4 * p4;
    return _ctor.getAngle(Math.atan2(_bkZ, _bfl));
  };
  _ctor.getDistance = function (p0, p1) {
    if (!p0 || !p1) {
      return 1e4;
    }
    var _buH = p1.x - p0.x;
    var _bvE = p1.y - p0.y;
    return Math.sqrt(_buH * _buH + _bvE * _bvE);
  };
  _ctor.v3Copy = function (p0, p1) {
    (p1 = p1 || cc.v3()).x = p0.x;
    p1.y = p0.y;
    p1.z = p0.z;
    return p1;
  };
  return _ctor;
}();
exports.MathUtils = exp_MathUtils;