Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ColliderUtils = undefined;
var $9NodeUtils = require("NodeUtils");
var exp_ColliderUtils = function () {
  function _ctor() {}
  _ctor.isBoundingBoxIntersect = function (p0, p1) {
    return cc.Intersection.rectRect($9NodeUtils.NodeUtils.getBoundingBox(p0), $9NodeUtils.NodeUtils.getBoundingBox(p1));
  };
  _ctor.isSysBoundingBoxIntersect = function (p0, p1) {
    return cc.Intersection.rectRect(p0.getBoundingBoxToWorld(), p1.getBoundingBoxToWorld());
  };
  _ctor.isNodeBoxColliderWPos = function (p0, p1) {
    return p0.getBoundingBoxToWorld().contains(p1);
  };
  _ctor.isNodePosInPolygon = function (p0, p1) {
    return cc.Intersection.pointInPolygon($9NodeUtils.NodeUtils.getWorldPos(p0), p1);
  };
  _ctor.isWPosInNodePhyPoly = function (p0, p1) {
    var _vl = p1.getComponent(cc.PhysicsPolygonCollider);
    if (null != _vl) {
      var _xn = [];
      var _xP = _vl.points;
      for (var _yJ = 0; _yJ < _xP.length; _yJ++) {
        _xn.push(_vl.offset.add(_xP[_yJ]));
      }
      return cc.Intersection.pointInPolygon($9NodeUtils.NodeUtils.getLocalPos(p0, p1), _xn);
    }
  };
  _ctor.isNodeBoxInPolygon = function (p0, p1) {
    return cc.Intersection.rectPolygon($9NodeUtils.NodeUtils.getBoundingBox(p0), p1);
  };
  _ctor.isNodeBoxInSplitPolygon = function (p0) {
    $9NodeUtils.NodeUtils.getBoundingBox(p0);
  };
  _ctor.checkInRect = function (p0, p1, p2) {
    undefined === p2 && (p2 = 1);
    var _Me = p1.convertToWorldSpaceAR(cc.v2(0, 0));
    var _Nu = p1.width * p2 / 2;
    var _Ox = p1.height * p2 / 2;
    return _Me.x - _Nu <= p0.x && _Me.x + _Nu >= p0.x && _Me.y - _Ox <= p0.y && _Me.y + _Ox >= p0.y;
  };
  return _ctor;
}();
exports.ColliderUtils = exp_ColliderUtils;