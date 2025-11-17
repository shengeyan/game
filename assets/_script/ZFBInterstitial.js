var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZFBInterstitial = undefined;
var $9Instance = require("Instance");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x19234a = window.my;
var exp_ZFBInterstitial = function () {
  function _ctor() {
    this.interstitialAd = null;
  }
  var _Cf;
  _Cf = _ctor;
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_Cf);
  };
  _ctor.prototype.show = function (p0, p1) {
    var _Gh = this;
    console.log(" ZFB_InterstitialMgr show", p0);
    if (_0x19234a && p0 && "" != p0) {
      console.log("window my 插屏开始创建：", p0);
      this.close();
      this.interstitialAd = _0x19234a.createInterstitialAd({
        adUnitId: p0
      });
      if (!this.interstitialAd) {
        return void console.error("插屏创建失败：", p0);
      }
      this.interstitialAd.onClose(this.close.bind(this));
      this.interstitialAd.onLoad(function () {
        _Gh.interstitialAd.show().then(function () {
          console.log("广告显示成功");
          p1 && p1.call(_Gh);
        }).catch(function (p2) {
          console.error("广告组件加载出现问题", p2);
        });
      });
      this.interstitialAd.onError(function (p2) {
        console.log("广告异常", p2);
      });
    } else {
      console.error("插屏拉取失败:没有参数");
    }
  };
  _ctor.prototype.close = function () {
    if (this.interstitialAd) {
      this.interstitialAd.destroy();
      this.interstitialAd = null;
    }
  };
  return _Cf = cc__decorate([ccp_ccclass], _ctor);
}();
exports.ZFBInterstitial = exp_ZFBInterstitial;