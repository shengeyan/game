var _0x380f0c2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DailyHeartPopup = undefined;
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9GameData = require("GameData");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_DailyHeartPopup = function (p0) {
  function _ctor() {
    var _bco = null !== p0 && p0.apply(this, arguments) || this;
    _bco.btnShare = null;
    _bco.btnNo = null;
    _bco.lightNode = null;
    return _bco;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.btnShare = $9NodeUtils.NodeUtils.getChild("content/btnShare", this.node);
    this.btnNo = $9NodeUtils.NodeUtils.getChild("content/btnNo", this.node);
    this.lightNode = $9NodeUtils.NodeUtils.getChild('content/light', this.node);
    $9ActionUtils.ActionUtils.rotationForever(this.lightNode);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bvh = this;
    this.onClickForTouchEnd(this.btnShare, function () {
      $9PlatformManager.PlatformManager.getInstance().shareAppMessageByReward(function () {
        $9GameManager.GameManager.getInstance().reportGameShare('daily_heart_popup');
        $9GameData.GameData.setInfiniteHeart(1800);
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART);
        $9ToastManager.ToastManager.getInstance().show("分享成功!!!");
        _bvh.hide();
      }, function () {
        $9ToastManager.ToastManager.getInstance().show('分享失败!!!');
      });
    });
    this.onClickForTouchEnd(this.btnNo, function () {
      _bvh.hide();
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.DailyHeartPopup = exp_DailyHeartPopup;