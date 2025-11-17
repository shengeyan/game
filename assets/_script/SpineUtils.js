Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SpineUtils = undefined;
var exp_SpineUtils = function () {
  function _ctor() {}
  _ctor.getSlot = function (p0, p1) {
    var _gd = p0.getComponent(sp.Skeleton);
    if (_gd) {
      return _gd.findSlot(p1);
    } else {
      return null;
    }
  };
  _ctor.getBone = function (p0, p1) {
    var _kG = p0.getComponent(sp.Skeleton);
    if (_kG) {
      return _kG.findBone(p1);
    } else {
      return null;
    }
  };
  _ctor.setSkin = function (p0, p1) {
    var _pj = p0.getComponent(sp.Skeleton);
    _pj && _pj.setSkin(p1);
  };
  _ctor.play = function (p0, p1, p2) {
    undefined === p2 && (p2 = true);
    var _tJ = p0.getComponent(sp.Skeleton);
    _tJ && _tJ.setAnimation(0, p1, p2);
  };
  _ctor.playCallBack = function (p0, p1, p2, p3) {
    undefined === p2 && (p2 = false);
    undefined === p3 && (p3 = null);
    if (p0) {
      var _At = p0.getComponent(sp.Skeleton);
      if (_At) {
        _At.setAnimation(0, p1, p2);
        _At.setCompleteListener(function (p4) {
          p4.animation.name == p1 && p3 && p3();
        });
      }
    }
  };
  _ctor.getSpineAnimationTime = function (p0, p1) {
    var _HX = p0.getComponent(sp.Skeleton);
    if (_HX) {
      return Number(_HX.findAnimation(p1).duration.toFixed(2));
    } else {
      return .5;
    }
  };
  _ctor.clearTracks = function (p0) {
    var _MY = p0.getComponent(sp.Skeleton);
    _MY && _MY.clearTracks();
  };
  return _ctor;
}();
exports.SpineUtils = exp_SpineUtils;