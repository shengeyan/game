var _0x5e;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GetHeartPopup = undefined;
var $9AudioManager = require("AudioManager");
var $9BasePopup = require("BasePopup");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9TimeUtils = require("TimeUtils");
var $9GameConfig = require("GameConfig");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GetHeartPopup = function (p0) {
  function _ctor() {
    var _XA = null !== p0 && p0.apply(this, arguments) || this;
    _XA.lightNode = null;
    _XA.heartNode = null;
    _XA.heartInfiniteNode = null;
    _XA.heartInfiniteTimeLabel = null;
    _XA.btnHome = null;
    return _XA;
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
    this.lightNode = $9NodeUtils.NodeUtils.getChild('content/light', this.node);
    this.heartNode = $9NodeUtils.NodeUtils.getChild('content/heart', this.node);
    this.heartInfiniteNode = $9NodeUtils.NodeUtils.getChild("content/heart_infinite", this.node);
    this.heartInfiniteTimeLabel = $9NodeUtils.NodeUtils.getChild("downTime/time", this.heartInfiniteNode).getComponent(cc.Label);
    this.btnHome = $9NodeUtils.NodeUtils.getChild("content/btnHome", this.node);
    $9ActionUtils.ActionUtils.rotationForever(this.lightNode);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bwD = this;
    this.onClickForTouchEnd(this.btnHome, function () {
      _bwD.hide();
    });
  };
  _ctor.prototype.init = function (p1) {
    if (p1) {
      this.heartNode.active = 1 == p1.type;
      this.heartInfiniteNode.active = 2 == p1.type;
      this.heartInfiniteNode.active && (this.heartInfiniteTimeLabel.string = $9TimeUtils.TimeUtils.formatSecond(p1.time));
      $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.PackUp);
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.GetHeartPopup = exp_GetHeartPopup;