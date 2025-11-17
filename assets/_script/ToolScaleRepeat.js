var _0x26a3d;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ToolScaleRepeat = undefined;
var _0x4b4d59 = cc._decorator.menu;
var $9ActionUtils = require("ActionUtils");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ToolScaleRepeat = function (p0) {
  function _ctor() {
    var _RK = null !== p0 && p0.apply(this, arguments) || this;
    _RK.startScale = 1;
    _RK.scale = 1.2;
    _RK.delayTime = 0;
    _RK.duration = .5;
    _RK.playOnLoad = true;
    return _RK;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    this.playOnLoad && this.play();
  };
  _ctor.prototype.play = function () {
    this.node.scale = this.startScale;
    $9ActionUtils.ActionUtils.repeat(this.node, cc.scaleTo(this.duration, this.scale, this.scale), cc.scaleTo(this.duration, this.startScale, this.startScale));
  };
  _ctor.prototype.changeAction = function (p1, p2) {
    $9ActionUtils.ActionUtils.repeat(this.node, cc.scaleTo(p2, this.node.scale, p1), cc.scaleTo(p2, this.startScale, this.startScale));
  };
  cc__decorate([ccp_property({
    tooltip: "初始缩放倍数"
  })], _ctor.prototype, "startScale", undefined);
  cc__decorate([ccp_property({
    tooltip: "缩放倍数"
  })], _ctor.prototype, "scale", undefined);
  cc__decorate([ccp_property({
    tooltip: "呼吸效果延时"
  })], _ctor.prototype, "delayTime", undefined);
  cc__decorate([ccp_property({
    tooltip: "呼吸效果时间"
  })], _ctor.prototype, "duration", undefined);
  cc__decorate([ccp_property({
    tooltip: "是否在运行游戏后自动播放"
  })], _ctor.prototype, "playOnLoad", undefined);
  return cc__decorate([ccp_ccclass, _0x4b4d59("Tool/ToolScaleRepeat")], _ctor);
}(cc.Component);
exports.ToolScaleRepeat = exp_ToolScaleRepeat;