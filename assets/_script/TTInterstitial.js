Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TTInterstitial = undefined;
var $9Instance = require("Instance");
var _0x20a31a = window.tt;
var exp_TTInterstitial = function () {
  function _ctor() {
    this.interstitialAd = null;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.show = function (p0, p1) {
    var _ky = this;
    console.log("TTInterstitial show", p0);
    if (_0x20a31a && p0 && "" != p0) {
      var _ng = _0x20a31a.getSystemInfoSync().appName;
      console.log("插屏开始判断平台：", _ng);
      if ("Toutiao" === _ng || "Douyin" === _ng) {
        console.log("插屏开始创建：", p0);
        this.close();
        this.interstitialAd = _0x20a31a.createInterstitialAd({
          adUnitId: p0
        });
        if (!this.interstitialAd) {
          return void console.error("插屏创建失败：", p0);
        }
        this.interstitialAd.onClose(this.close.bind(this));
        this.interstitialAd.load().then(function () {
          console.log("插屏拉取成功");
          _ky.interstitialAd.show().then(function () {
            console.log("广告显示成功");
            p1 && p1.call(_ky);
          }).catch(function (p2) {
            console.error("广告组件加载出现问题", p2);
          });
        }).catch(function (p2) {
          console.error("插屏拉取失败", p2);
          _ky.close();
        });
      }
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
exports.TTInterstitial = exp_TTInterstitial;