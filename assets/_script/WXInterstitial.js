Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WXInterstitial = undefined;
var $9Instance = require("Instance");
var _0x1fdc74 = window.wx;
var exp_WXInterstitial = function () {
  function _ctor() {
    this.interstitialAd = null;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.show = function (p0, p1) {
    var _kA = this;
    console.log(" WX_InterstitialMgr show", p0);
    if (_0x1fdc74 && p0 && "" != p0) {
      console.log("window wx 插屏开始创建：", p0);
      this.close();
      this.interstitialAd = _0x1fdc74.createInterstitialAd({
        adUnitId: p0
      });
      if (!this.interstitialAd) {
        return;
      }
      this.interstitialAd.onClose(this.close.bind(this));
      this.interstitialAd.load().then(function () {
        console.log("插屏拉取成功");
        _kA.interstitialAd.show().then(function () {
          console.log("广告显示成功");
          p1 && p1.call(_kA);
        }).catch(function (p2) {
          console.error("广告组件加载出现问题", p2);
        });
      }).catch(function (p2) {
        console.error("插屏", p2);
        _kA.close();
      });
    } else {
      console.error("插屏拉取失败:没有参数");
    }
  };
  _ctor.prototype.close = function () {
    if (this.interstitialAd) {
      this.interstitialAd.offClose(this.close.bind(this));
      this.interstitialAd.destroy();
      this.interstitialAd = null;
    }
  };
  return _ctor;
}();
exports.WXInterstitial = exp_WXInterstitial;