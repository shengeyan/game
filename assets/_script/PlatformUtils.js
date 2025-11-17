Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PlatformUtils = undefined;
var exp_PlatformUtils = function () {
  function _ctor() {}
  _ctor.isTT = function () {
    return null != window.tt;
  };
  _ctor.isWechat = function () {
    return window.wx && !window.qq && !window.tt && !window.ks;
  };
  _ctor.isKS = function () {
    return null != window.ks;
  };
  _ctor.isQQ = function () {
    return null != window.qq;
  };
  _ctor.isOppo = function () {
    return window.qg && window.qg.setLoadingProgress && !window.hbs;
  };
  _ctor.isVivo = function () {
    return window.qg && !window.qg.setLoadingProgress && !window.hbs;
  };
  _ctor.isOV = function () {
    return window.qg && !window.hbs;
  };
  _ctor.isHW = function () {
    return window.hbs && !window.qg;
  };
  _ctor.isIOS = function () {
    return cc.sys.isNative && cc.sys.isMobile && cc.sys.os == cc.sys.OS_IOS;
  };
  _ctor.isAndroid = function () {
    return !this.isOppo() && !this.isVivo() && cc.sys.isNative && cc.sys.isMobile && cc.sys.os == cc.sys.OS_ANDROID;
  };
  _ctor.isWebMobile = function () {
    return !cc.sys.isNative && (cc.sys.platform == cc.sys.MOBILE_BROWSER || cc.sys.platform == cc.sys.DESKTOP_BROWSER);
  };
  _ctor.isBL = function () {
    return null != window.bl;
  };
  _ctor.isZFB = function () {
    return null != window.my;
  };
  return _ctor;
}();
exports.PlatformUtils = exp_PlatformUtils;