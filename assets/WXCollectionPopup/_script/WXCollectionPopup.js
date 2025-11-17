var _0xf;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.WXCollectionPopup = undefined;
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9TimeUtils = require("TimeUtils");
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var _0x3dd4a9 = cc._decorator.ccclass;
var exp_WXCollectionPopup = function (p0) {
  function _ctor() {
    var _bdw = null !== p0 && p0.apply(this, arguments) || this;
    _bdw.btnClose = null;
    _bdw.btnOk = null;
    _bdw.btnGet = null;
    _bdw.itemNode = null;
    return _bdw;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initButton();
  };
  _ctor.prototype.initNode = function () {
    this.btnOk = $9NodeUtils.NodeUtils.getChild("content/btnOk", this.node);
    this.btnClose = $9NodeUtils.NodeUtils.getChild("content/btnClose", this.node);
    this.btnGet = $9NodeUtils.NodeUtils.getChild("content/btnGet", this.node);
    this.itemNode = $9NodeUtils.NodeUtils.getChild("content/item", this.node);
    $9ActionUtils.ActionUtils.rotationForever(this.itemNode.getChildByName("light"));
  };
  _ctor.prototype.initButton = function () {
    this.initBtnClose();
    this.initBtnOk();
  };
  _ctor.prototype.initBtnClose = function () {
    var _bxJ = this;
    this.onClickForTouchEnd(this.btnClose, function () {
      _bxJ.hideNode();
    });
    this.onClickForTouchEnd(this.btnOk, function () {
      _bxJ.hideNode();
    });
  };
  _ctor.prototype.hideNode = function () {
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9GameEvent.GameEvent.EVENT_TT_SIDEBAR_GIFT, {
      result: "close"
    });
    this.hide();
  };
  _ctor.prototype.initBtnOk = function () {
    var _bHf = this;
    var _bHH = $9TimeUtils.TimeUtils.formatDate(new Date(), "yyyyMMdd");
    var _bJh = this.btnGet.getComponentInChildren(cc.Label);
    var _bKx = $9GameUser.GameUser.getInstance().sidebarCardRewardDate == _bHH;
    var _bMk = this.btnGet.getChildByName("lock");
    _bJh.string = _bKx ? "已领取" : '领取';
    _bMk.active = !$9GameData.GameData.isLaunchFromTTSidebarCard && !_bKx;
    _bJh.node.setPosition(_bMk.active ? 27.245 : 0, 0);
    $9SpriteUtils.SpriteUtils.setGrayMaterial(this.btnGet.getComponentInChildren(cc.Sprite), _bKx);
    this.onClickForTouchEnd(this.btnGet, function () {
      if ($9GameUser.GameUser.getInstance().sidebarCardRewardDate == _bHH) {
        $9ToastManager.ToastManager.getInstance().show("今天的福利已经领取！");
      } else {
        $9GameData.GameData.isLaunchFromTTSidebarCard && _bHf.receivedFunc(_bHH);
      }
    });
  };
  _ctor.prototype.receivedFunc = function (p1) {
    this.btnGet.targetOff(this.btnGet);
    $9GameUser.GameUser.getInstance().sidebarCardRewardDate = p1;
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9GameEvent.GameEvent.EVENT_TT_SIDEBAR_GIFT, {
      result: "claim"
    });
    $9GameUser.GameUser.getInstance().setPropNum($9GameEmun.GameProp.AddBottle, $9GameUser.GameUser.getInstance().getPropNum($9GameEmun.GameProp.AddBottle) + 1);
    $9ToastManager.ToastManager.getInstance().show("领取成功!!!");
    this.hideNode();
  };
  _ctor.prototype.onHide = function (p1) {
    p0.prototype.onHide.call(this, p1);
    var _cmR = cc.director.getScene().getChildByName("Canvas").getComponent('HomeScene');
    _cmR && _cmR.initBtnSidebarRed();
  };
  return cc__decorate([_0x3dd4a9], _ctor);
}($9BasePopup.BasePopup);
exports.WXCollectionPopup = exp_WXCollectionPopup;