var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KSInterstitial = undefined;
var $9Instance = require("Instance");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x436867 = window.ks;
var exp_KSInterstitial = function () {
  function _ctor() {
    this.interstitialAd = null;
  }
  var _Cd;
  _Cd = _ctor;
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_Cd);
  };
  _ctor.prototype.show = function (p0, p1, p2) {
    var _Gq = this;
    var _GS = this;
    console.log("KSInterstitial show", p0);
    if (_0x436867 && p0 && "" != p0) {
      console.log("插屏开始创建：", p0);
      this.close();
      this.interstitialAd = _0x436867.createInterstitialAd({
        adUnitId: p0
      });
      if (!this.interstitialAd) {
        return;
      }
      this.interstitialAd.onClose(function () {
        p2 && p2.call(_GS);
        _GS.close.bind(_GS);
      });
      this.interstitialAd.show().then(function () {
        console.log("广告显示成功");
        p1 && p1.call(_Gq);
      }).catch(function (p3) {
        console.error("广告组件加载出现问题", p3);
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
  return _Cd = cc__decorate([ccp_ccclass], _ctor);
}();
exports.KSInterstitial = exp_KSInterstitial;