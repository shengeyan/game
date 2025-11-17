var _0x1f0a1e2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HeartItem = undefined;
var $9PopupManager = require("PopupManager");
var $9BaseComponent = require("BaseComponent");
var $9BasePopup = require("BasePopup");
var $9NodeUtils = require("NodeUtils");
var $9TimeUtils = require("TimeUtils");
var $9UIConfig = require("UIConfig");
var $9Constant = require("Constant");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_HeartItem = function (p0) {
  function _ctor() {
    var _Zm = null !== p0 && p0.apply(this, arguments) || this;
    _Zm.infiniteNode = null;
    _Zm.heartNum = null;
    _Zm.btnAdd = null;
    _Zm.timeLabel = null;
    _Zm.startDownTime = false;
    return _Zm;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.load = function () {
    p0.prototype.load.call(this);
    this.initBtn();
    this.initEvent();
  };
  _ctor.prototype.initBtn = function () {
    var _bji = this;
    this.btnAdd && this.onClickForTouchEnd(this.btnAdd, function () {
      _bji.closeParentPopup();
      $9PopupManager.PopupManager.getInstance().showAtOnce({
        info: $9UIConfig.PopupConfig.RecoverHeartPopup
      });
    });
  };
  _ctor.prototype.closeParentPopup = function () {
    var _bpI = this.node.parent;
    _bpI && _bpI.getComponent($9BasePopup.BasePopup) && _bpI.getComponent($9BasePopup.BasePopup).hide();
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART, this.updateView, this);
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.updateView();
  };
  _ctor.prototype.updateView = function () {
    this.setHeartNum();
    this.setHeartTime();
  };
  _ctor.prototype.setHeartNum = function () {
    var _bBi = $9GameUser.GameUser.getInstance().heart;
    this.infiniteNode.active = _bBi > $9Constant.Constant.MaxHeart;
    this.heartNum.node.active = _bBi <= $9Constant.Constant.MaxHeart;
    this.heartNum.string = _bBi.toString();
  };
  _ctor.prototype.setHeartTime = function () {
    var _bHt = $9GameUser.GameUser.getInstance().heart;
    var _bID = $9GameUser.GameUser.getInstance().heartTime;
    if (_bHt == $9Constant.Constant.MaxHeart) {
      this.startDownTime = false;
      this.timeLabel.string = "已满";
    } else {
      this.timeLabel.string = $9TimeUtils.TimeUtils.formatSecond(_bID);
      this.startDownTime = true;
    }
  };
  _ctor.prototype.update = function () {
    this.startDownTime && (this.timeLabel.string = $9TimeUtils.TimeUtils.formatSecond($9GameUser.GameUser.getInstance().heartTime));
  };
  _ctor.prototype.playDownAction = function (p1) {
    var _bTR = $9NodeUtils.NodeUtils.getChild("down", this.node);
    if (_bTR) {
      _bTR.active = true;
      _bTR.opacity = 255;
      cc.tween(_bTR).parallel(cc.tween().to(.8, {
        y: -80
      }), cc.tween().to(.8, {
        opacity: 0
      })).call(function () {
        p1 && p1();
      }).start();
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "infiniteNode", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "heartNum", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "btnAdd", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "timeLabel", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.HeartItem = exp_HeartItem;