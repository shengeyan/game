var _0x4a;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ShieldingLayer = undefined;
var $9GameUser = require("GameUser");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9TimeUtils = require("TimeUtils");
var _0x54d6bf = cc._decorator.ccclass;
var exp_ShieldingLayer = function (p0) {
  function _ctor() {
    var _Sm = null !== p0 && p0.apply(this, arguments) || this;
    _Sm.xiuXianUnlockTime = 0;
    _Sm.isUpdateStoryXiuXian = false;
    _Sm.main = null;
    return _Sm;
  }
  var _WG;
  cc__extends(_ctor, p0);
  _WG = _ctor;
  _ctor.show = function () {
    cc.log("显示屏蔽层");
  };
  _ctor.hide = function () {
    cc.log("关闭屏蔽层");
  };
  _ctor.prototype.onLoad = function () {
    cc.log("ShieldingLayer onLoad");
    cc.game.addPersistRootNode(this.node);
    _WG._instance = this;
    this.main = this.node.getChildByName("main");
    cc.game.on(cc.game.EVENT_HIDE, function () {
      $9GameUser.GameUser.getInstance().saveHeartTime();
      $9GameUser.GameUser.getInstance().exitTime = $9TimeUtils.TimeUtils.getTime();
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_HIDE);
    });
  };
  _ctor._instance = null;
  return _WG = cc__decorate([_0x54d6bf], _ctor);
}(cc.Component);
exports.ShieldingLayer = exp_ShieldingLayer;