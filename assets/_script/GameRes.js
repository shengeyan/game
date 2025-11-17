Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameRes = undefined;
var $9BundleUtils = require("BundleUtils");
var $9CCUtils = require("CCUtils");
var $9Instance = require("Instance");
var $9UIConfig = require("UIConfig");
var exp_GameRes = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.initGameCommonRes = function () {
    var _mb = this;
    $9CCUtils.CCUtils.loadResDirSync("Common", cc.SpriteFrame).then(function (p0) {
      var _ou = null;
      for (var _pd = 0; _pd < p0.length; _pd++) {
        _ou = p0[_pd];
        _mb[_ou.name] = _ou;
      }
    });
  };
  _ctor.prototype.setShare = function (p0) {
    $9CCUtils.CCUtils.loadResSync("Common/share", cc.SpriteFrame).then(function (p1) {
      p0.spriteFrame = p1;
    });
  };
  _ctor.prototype.setVideo = function (p0) {
    $9CCUtils.CCUtils.loadResSync("Common/video", cc.SpriteFrame).then(function (p1) {
      p0.spriteFrame = p1;
    });
  };
  _ctor.prototype.setGameRes = function (p0, p1) {
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Res, "GameRes/" + p1, cc.SpriteFrame).then(function (p2) {
      p0.spriteFrame = p2;
    });
  };
  _ctor.prototype.setUICommonRes = function (p0, p1) {
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Res, "UI/Common/" + p1, cc.SpriteFrame).then(function (p2) {
      p0.spriteFrame = p2;
    });
  };
  _ctor.prototype.setPropRes = function (p0, p1) {
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Res, "GameRes/Prop/" + p1, cc.SpriteFrame).then(function (p2) {
      p0.spriteFrame = p2;
    });
  };
  _ctor.prototype.getSpSkeletonData = function (p0, p1) {
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Res, "Spine/" + p0, sp.SkeletonData).then(function (p2) {
      p1(p2);
    });
  };
  return _ctor;
}();
exports.GameRes = exp_GameRes;