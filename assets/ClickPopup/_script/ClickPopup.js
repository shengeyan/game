var _0x1a6aab2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ClickPopup = undefined;
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9BasePopup = require("BasePopup");
var $9Constant = require("Constant");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var _0x4eecb4 = cc._decorator.ccclass;
var exp_ClickPopup = function (p0) {
  function _ctor() {
    var _WG = null !== p0 && p0.apply(this, arguments) || this;
    _WG._refreshTime = 0.1;
    _WG._curRefreshTime = 0.1;
    return _WG;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.start = function () {
    this.initNode();
    this.initEventListener();
  };
  _ctor.prototype.initNode = function () {};
  _ctor.prototype.initEventListener = function () {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node._touchListener.setSwallowTouches(false);
  };
  _ctor.prototype.onTouchStart = function () {
    if (this._curRefreshTime <= 0) {
      this._curRefreshTime = this._refreshTime;
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_PLAYER_CLICK);
    }
  };
  _ctor.prototype.update = function (p1) {
    this._curRefreshTime -= p1;
    this._onUpdateHeart(p1);
  };
  _ctor.prototype._onUpdateHeart = function (p1) {
    var _bqN = $9GameUser.GameUser.getInstance().heartTime;
    if ($9GameUser.GameUser.getInstance().heart != $9Constant.Constant.MaxHeart) {
      if (_bqN <= 0) {
        if ($9GameUser.GameUser.getInstance().heart > $9Constant.Constant.MaxHeart) {
          $9GameUser.GameUser.getInstance().heart = $9Constant.Constant.MaxHeart;
        } else {
          $9GameUser.GameUser.getInstance().heart += 1;
        }
        $9GameUser.GameUser.getInstance().heartTime = $9Constant.Constant.HeartIntervalTime;
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART);
      } else {
        $9GameUser.GameUser.getInstance().setTempHeartTime($9GameUser.GameUser.getInstance().heartTime - p1);
      }
    }
  };
  return cc__decorate([_0x4eecb4], _ctor);
}($9BasePopup.BasePopup);
exports.ClickPopup = exp_ClickPopup;