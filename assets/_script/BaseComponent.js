var _0x134e4a2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BaseComponent = undefined;
var $9GameConfig = require("GameConfig");
var $9AudioManager = require("AudioManager");
var $9EventManager = require("EventManager");
var $9NodeUtils = require("NodeUtils");
var $9TimeUtils = require("TimeUtils");
var _0x5f4c7c = cc._decorator.ccclass;
var exp_BaseComponent = function (p0) {
  function _ctor() {
    var _TP = null !== p0 && p0.apply(this, arguments) || this;
    _TP.nodeMap = {};
    _TP.eventList = [];
    _TP.className = null;
    return _TP;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    this.loadBefore();
    this.load();
    this.loadAfter();
    this.className = cc.js.getClassName(this);
  };
  _ctor.prototype.loadBefore = function () {};
  _ctor.prototype.load = function () {};
  _ctor.prototype.loadAfter = function () {};
  _ctor.prototype.start = function () {
    this.startBefore();
    this.start_();
    this.startAfter();
  };
  _ctor.prototype.startBefore = function () {};
  _ctor.prototype.start_ = function () {};
  _ctor.prototype.startAfter = function () {};
  _ctor.prototype.update = function (p1) {
    this.updateData(p1);
    this.updateUI(p1);
  };
  _ctor.prototype.updateData = function () {};
  _ctor.prototype.updateUI = function () {};
  _ctor.prototype.regisEvent = function (p1, p2, p3) {
    $9EventManager.EventManager.getInstance().regisEvent(p1, p2, p3);
    this.eventList.push({
      event: p1,
      func: p2,
      target: p3
    });
  };
  _ctor.prototype.removeEvent = function (p1, p2, p3) {
    $9EventManager.EventManager.getInstance().removeEvent(p1, p2, p3);
  };
  _ctor.prototype.onDestroy = function () {
    this.destroyEvent();
  };
  _ctor.prototype.destroyEvent = function () {
    var _bAt = null;
    for (var _bBa = 0; _bBa < this.eventList.length; _bBa++) {
      _bAt = this.eventList[_bBa];
      this.removeEvent(_bAt.event, _bAt.func, _bAt.target);
    }
  };
  _ctor.prototype.onClick = function (p1, p2, p3, p4) {
    undefined === p3 && (p3 = 0);
    undefined === p4 && (p4 = true);
    if (p1) {
      p1.targetOff(p1);
      p1.on(cc.Node.EventType.TOUCH_START, function (p5) {
        p4 && $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.ClickButton);
        p2 && p2(p5);
      }, p1);
    } else {
      cc.error("onClick node == null");
    }
  };
  _ctor.prototype.onClickForTouchEnd = function (p1, p2, p3, p4) {
    undefined === p3 && (p3 = 0);
    undefined === p4 && (p4 = true);
    if (p1) {
      var _bUB = null;
      p1.targetOff(p1);
      p1.on(cc.Node.EventType.TOUCH_START, function () {
        _bUB = $9TimeUtils.TimeUtils.getTime();
      }, p1);
      p1.on(cc.Node.EventType.TOUCH_END, function (p5) {
        if ($9TimeUtils.TimeUtils.isPassTime(_bUB, p3)) {
          p4 && $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.ClickButton);
          p2 && p2(p5);
        }
      }, p1);
    } else {
      cc.error("onClick node == null");
    }
  };
  _ctor.prototype.onTouch = function (p1, p2, p3) {
    undefined === p3 && (p3 = 1);
    if (p1) {
      var _cjo = this;
      var _cjS = function _0x67667b() {
        p2 && p2();
        p1.targetOff(p1);
      };
      p1.targetOff(p1);
      p1.on(cc.Node.EventType.TOUCH_START, function () {
        _cjo.scheduleOnce(_cjS, p3);
      }, p1);
      p1.on(cc.Node.EventType.TOUCH_END, function () {
        _cjo.unschedule(_cjS);
      }, p1);
    } else {
      cc.error("onTouch node == null");
    }
  };
  _ctor.prototype.autoSeek = function (p1) {
    undefined === p1 && (p1 = null);
    var _cwa = this;
    null == p1 && (p1 = this.node);
    $9NodeUtils.NodeUtils.foreachNode(p1, function (p2) {
      _cwa.nodeMap[p2.name] = p2;
    });
  };
  _ctor.prototype.pauseSelf = function () {
    cc.director.getScheduler().pauseTarget(this);
  };
  _ctor.prototype.resumeSelf = function () {
    cc.director.getScheduler().resumeTarget(this);
  };
  _ctor.prototype.removeSelf = function () {
    this.node.destroy();
  };
  return cc__decorate([_0x5f4c7c], _ctor);
}(cc.Component);
exports.BaseComponent = exp_BaseComponent;