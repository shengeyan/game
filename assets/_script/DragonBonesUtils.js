Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DragonBonesUtils = undefined;
var $9PointUtils = require("PointUtils");
var exp_DragonBonesUtils = function () {
  function _ctor() {}
  _ctor.getArmatureDisplay = function (p0) {
    return p0.getComponent(dragonBones.ArmatureDisplay);
  };
  _ctor.getSlot = function (p0, p1) {
    var _jH = this.getArmatureDisplay(p0);
    var _kN = null == _jH ? null : _jH.armature();
    var _mg = null == _kN ? null : _kN.getSlot(p1);
    _mg || cc.warn("DragonBonesUtils getSlot", p0.name, "节点不存在，或节点隐藏了，或插槽名字写错");
    return _mg;
  };
  _ctor.getBone = function (p0, p1) {
    var _rk = this.getArmatureDisplay(p0);
    var _sq = null == _rk ? null : _rk.armature();
    var _tJ = null == _sq ? null : _sq.getBone(p1);
    _tJ || cc.warn("DragonBonesUtils getBone", p0.name, "节点不存在，或节点隐藏了，或骨骼名字写错");
    return _tJ;
  };
  _ctor.getBoneRotation = function (p0, p1) {
    var _yV = this.getBone(p0, p1);
    var _Ab = 0;
    if (_yV) {
      _Ab = $9PointUtils.PointUtils.radian2Angle(_yV.boneData.transform.rotation);
    } else {
      cc.warn("骨骼不存在，使用默认值：0");
    }
    return _Ab;
  };
  _ctor.isAnim = function (p0) {
    return null != this.getArmatureDisplay(p0);
  };
  _ctor.play = function (p0, p1, p2) {
    undefined === p2 && (p2 = 1);
    var _IP = this.getArmatureDisplay(p0);
    if (_IP) {
      _IP.playAnimation(p1, p2);
    } else {
      cc.warn("DragonBonesUtils armatureDisplay == null");
    }
  };
  _ctor.playOnceX = function (p0, p1, p2) {
    this.removeAllEvent(p0);
    this.playOnce(p0, p1, p2);
  };
  _ctor.playOnce = function (p0, p1, p2) {
    if (!this.isHasAnimation(p0, p1)) {
      cc.error("DragonBonesUtils 没有这个动作名字 ", p1);
      return void (p2 && p2());
    }
    var _Vd = p0.getComponent(dragonBones.ArmatureDisplay);
    _Vd.playAnimation(p1, 1);
    _Vd.addEventListener(dragonBones.EventObject.COMPLETE, function (p3) {
      p2 && p2(p3);
    }, p0);
  };
  _ctor.addAllEvent = function (p0, p1) {
    var _bbH = p0.getComponent(dragonBones.ArmatureDisplay);
    var _bde = ["START", "LOOP_COMPLETE", "COMPLETE", "FADE_IN", "FADE_IN_COMPLETE", "FADE_OUT", "FADE_OUT_COMPLETE", "FRAME_EVENT", "SOUND_EVENT"];
    var _bge = function _0xf99d3(p2) {
      p1 && p1(p2);
    };
    if (_bbH) {
      for (var _biG = 0; _biG < _bde.length; _biG++) {
        _bbH.addEventListener(dragonBones.EventObject[_bde[_biG]], _bge, p0);
      }
    } else {
      cc.warn("DragonBonesUtils armatureDisplay == null");
    }
  };
  _ctor.removeAllEvent = function (p0, p1) {
    undefined === p1 && (p1 = ["START", "LOOP_COMPLETE", "COMPLETE", "FADE_IN", "FADE_IN_COMPLETE", "FADE_OUT", "FADE_OUT_COMPLETE", "FRAME_EVENT", "SOUND_EVENT"]);
    var _bsJ = this.getArmatureDisplay(p0);
    if (_bsJ) {
      for (var _but = 0; _but < p1.length; _but++) {
        _bsJ.removeEventListener(dragonBones.EventObject[p1[_but]]);
      }
    } else {
      cc.warn("DragonBonesUtils armatureDisplay == null");
    }
  };
  _ctor.isHasAnimation = function (p0, p1) {
    var _bAF = this.getArmatureDisplay(p0);
    return -1 != _bAF.getAnimationNames(_bAF.armatureName).indexOf(p1);
  };
  return _ctor;
}();
exports.DragonBonesUtils = exp_DragonBonesUtils;