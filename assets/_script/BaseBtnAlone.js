var _0x22a;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9GameEmun = require("GameEmun");
var $9PlatformUtils = require("PlatformUtils");
var $9BaseAd = require("BaseAd");
var $9BaseComponent = require("BaseComponent");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_BaseBtnAlone = function (p0) {
  function _ctor() {
    var _SJ = null !== p0 && p0.apply(this, arguments) || this;
    _SJ.isAllow = false;
    _SJ.isConvertShare = false;
    _SJ.iconName = "";
    _SJ.adStatus = $9GameEmun.AdBtnStatus.None;
    return _SJ;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
    this.initNode();
  };
  _ctor.prototype.initNode = function () {
    var _bbY = this;
    this.isConvertShare = this.isConvertShare && ($9PlatformUtils.PlatformUtils.isTT() || $9PlatformUtils.PlatformUtils.isWechat() || $9PlatformUtils.PlatformUtils.isWebMobile());
    var _bfI = this.node.getComponentsInChildren($9BaseAd.default);
    for (var _bhl = 0; _bhl < _bfI.length; _bhl++) {
      _bfI[_bhl].initGame(this.isAllow, this.isConvertShare, function (p1) {
        _bbY.adStatus = p1;
      });
    }
  };
  _ctor.prototype.showUI = function () {
    var _bmH = this.node.getComponentsInChildren($9BaseAd.default);
    for (var _bok = 0; _bok < _bmH.length; _bok++) {
      _bmH[_bok].showNode();
    }
  };
  _ctor.prototype.onClickCall = function () {};
  cc__decorate([ccp_property({
    tooltip: "是否可以使用券"
  })], _ctor.prototype, "isAllow", undefined);
  cc__decorate([ccp_property({
    tooltip: "是否允许切换分享"
  })], _ctor.prototype, "isConvertShare", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.default = def_BaseBtnAlone;