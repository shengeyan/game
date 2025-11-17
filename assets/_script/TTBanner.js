Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TTBanner = undefined;
var $9Instance = require("Instance");
var _0x1754aa = window.tt;
var exp_TTBanner = function () {
  function _ctor() {
    this.bannerAds = new Map();
    this.rects = new Map();
    this.onShowCallback = new Map();
    this.onDestroyCallback = new Map();
    this.onHideCallback = new Map();
    this.showing = "";
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.create = function (p0, p1) {
    console.log("开始创建banner：", p0);
    var _oC = _0x1754aa.getSystemInfoSync();
    var _pD = _oC.appName;
    if (_0x1754aa && ("Douyin" === _pD || "TouTiao" === _pD)) {
      if (!this.bannerAds.has(p0)) {
        var _sQ = _0x1754aa.createBannerAd({
          adUnitId: p0,
          style: {
            width: 208,
            top: _oC.windowHeight - 200
          },
          adIntervals: 30
        });
        _sQ.style.left = (_oC.windowWidth - 208) / 2;
        _sQ.onLoad(function (p2) {
          console.log("banner onLoad", p2);
        });
        _sQ.onError(function (p2) {
          console.log("onError", p2);
        });
        _sQ.onResize(function (p2) {
          console.log("size++++", p2.width, p2.height, _sQ);
        });
        this.bannerAds.set(p0, _sQ);
      }
      p1 && (this.bannerAds.get(p0).style = p1);
    }
  };
  _ctor.prototype.createAndShow = function (p0, p1) {
    var _Kj = _0x1754aa.getSystemInfoSync().appName;
    if (!(!_0x1754aa || "Douyin" !== _Kj && "TouTiao" !== _Kj)) {
      this.create(p0, p1);
      this.show(p0, p1);
    }
  };
  _ctor.prototype.refreshAD = function (p0, p1) {
    this.destroy(p0);
    p1 && this.rects["delete"](p0);
    this.createAndShow(p0, p1);
  };
  _ctor.prototype.show = function (p0, p1) {
    console.log("banner Show", p0, this.showing);
    if (this.showing != p0) {
      if (this.bannerAds.has(p0)) {
        this.bannerAds.get(p0).show().then(function () {
          console.log("bannerAds广告显示成功");
        }).catch(function (p2) {
          console.log("bannerAds广告组件出现问题", p2);
        });
        "" == this.showing && (this.showing = p0);
        this.onShowCallback.has(p0) && this.onShowCallback.get(p0)();
      } else {
        _0x1754aa && this.createAndShow(p0, p1);
      }
    }
  };
  _ctor.prototype.hide = function (p0) {
    if (this.bannerAds.has(p0)) {
      this.bannerAds.get(p0).hide();
      this.showing == p0 && (this.showing = "");
      this.onHideCallback.has(p0) && this.onHideCallback.get(p0)();
    }
  };
  _ctor.prototype.tempHide = function () {
    console.log("tempHide", this.showing);
    if ("" != this.showing && this.bannerAds.has(this.showing)) {
      this.bannerAds.get(this.showing).hide();
      this.onHideCallback.has(this.showing) && this.onHideCallback.get(this.showing)();
    }
  };
  _ctor.prototype.tempShow = function () {
    "" != this.showing && this.show(this.showing);
  };
  _ctor.prototype.destroy = function (p0) {
    if (this.bannerAds.has(p0)) {
      this.showing == p0 && (this.showing = "");
      this.onDestroyCallback.has(p0) && this.onDestroyCallback.get(p0)();
      this.bannerAds.get(p0).offLoad(function (p1) {
        console.log(p1);
      });
      this.bannerAds.get(p0).offError(function (p1) {
        console.log(p1);
      });
      this.bannerAds.get(p0).offResize(function (p1) {
        console.log(p1);
      });
      this.bannerAds.get(p0).destroy();
      this.bannerAds["delete"](p0);
    }
  };
  return _ctor;
}();
exports.TTBanner = exp_TTBanner;