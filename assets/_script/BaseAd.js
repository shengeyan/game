var _0x1add6f2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9GameEvent = require("GameEvent");
var $9SpriteUtils = require("SpriteUtils");
var $9BaseComponent = require("BaseComponent");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_BaseAd = function (p0) {
  function _ctor() {
    var _Uf = null !== p0 && p0.apply(this, arguments) || this;
    _Uf.iconName = "";
    _Uf.isAllow = false;
    _Uf.isConvertShare = false;
    _Uf.statusFunc = null;
    return _Uf;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    this.initEvent();
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_AD_COUPONS, this.showNode, this);
  };
  _ctor.prototype.initGame = function (p1, p2, p3) {
    undefined === p1 && (p1 = false);
    undefined === p2 && (p2 = false);
    this.isAllow = p1;
    this.isConvertShare = p2;
    this.statusFunc = p3;
    this.iconName = this.node.getComponent(cc.Sprite).spriteFrame.name || "ad";
    this.showNode();
  };
  _ctor.prototype.showNode = function () {
    var _bmT;
    var _bno = "";
    if (this.isAllow) {
      _bmT = $9GameEmun.AdBtnStatus.Ticket;
      _bno = "Common/icon_top_mgg";
    } else if (this.isConvertShare || !$9GameData.GameData.isOwnAd) {
      _bmT = $9GameEmun.AdBtnStatus.Share;
      _bno = "Common/share/" + this.iconName;
    } else {
      _bmT = $9GameEmun.AdBtnStatus.Ad;
      _bno = "Common/ad/" + this.iconName;
    }
    this.statusFunc(_bmT);
    $9SpriteUtils.SpriteUtils.setResourceSprite(this.node, _bno);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.default = def_BaseAd;