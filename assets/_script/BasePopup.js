var _0x12db;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BasePopup = undefined;
var $9GameData = require("GameData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9BaseComponent = require("BaseComponent");
var _0x5a6912 = cc._decorator.ccclass;
var exp_BasePopup = function (p0) {
  function _ctor() {
    var _Sq = null !== p0 && p0.apply(this, arguments) || this;
    _Sq._animTime = .3;
    _Sq._options = {};
    _Sq._finishCallback = null;
    _Sq._onLoadFinishCallback = null;
    _Sq._isDidOnLoad = false;
    _Sq._isDidShowPromise = false;
    _Sq._params = null;
    _Sq._blocker = null;
    return _Sq;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
    this._isDidOnLoad = true;
    this._onLoadFinishCallback && this._onLoadFinishCallback();
  };
  _ctor.prototype.onDestroy = function () {
    $9GameData.GameData.shiftPopupStopTime(this.node.name);
    p0.prototype.onDestroy.call(this);
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.onAdapterUI();
  };
  _ctor.prototype.onAdapterUI = function () {};
  _ctor.prototype.show = function (p1, p2) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = .3);
    var _boD = this;
    if (!this._isDidShowPromise && this._isDidOnLoad) {
      this._isDidShowPromise = true;
      return new Promise(function (p3) {
        p2 = null == p2 ? _boD._animTime : p2;
        _boD._animTime = p2;
        _boD._options = p1 || Object.create(null);
        var _bvB = _boD.node.getChildByName("background");
        var _bwU = _boD.node.getChildByName("content");
        _boD.node.active = true;
        _bvB.active = true;
        _bvB.opacity = 0;
        _bwU.active = true;
        _bwU.scale = .5;
        _bwU.opacity = 0;
        _boD.init(_boD._options);
        _boD.updateDisplay(_boD._options);
        cc.log("BasePopup >>>>>>>> 显示界面前发送事件");
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_POPUP_SHOW, _boD._params && _boD._params.info);
        if (0 === p2) {
          _bvB.opacity = 180;
          _bwU.opacity = 255;
          _bwU.scale = 1;
          p3(null);
          return void _boD.onShow();
        }
        cc.tween(_bvB).to(.8 * p2, {
          opacity: 180
        }).start();
        cc.tween(_bwU).to(p2, {
          opacity: 255,
          scale: 1
        }, {
          easing: "backOut"
        }).call(function () {
          p3(null);
          _boD.onShow();
        }).start();
      });
    }
  };
  _ctor.prototype.hide = function (p1, p2) {
    undefined === p1 && (p1 = .3);
    undefined === p2 && (p2 = false);
    var _bWI = this;
    return new Promise(function (p3) {
      var _bYi = _bWI.node.getChildByName("background");
      var _bZz = _bWI.node.getChildByName("content");
      if (0 == p1) {
        _bWI.node.active = false;
        _bWI.onHide(p2);
        p3(null);
        return void (_bWI._finishCallback && _bWI._finishCallback());
      }
      if (null == _bWI._blocker) {
        _bWI._blocker = new cc.Node("blocker");
        _bWI._blocker.addComponent(cc.BlockInputEvents);
        _bWI._blocker.setParent(_bWI.node);
        _bWI._blocker.setContentSize(_bWI.node.getContentSize());
      }
      _bWI._blocker.active = true;
      cc.tween(_bYi).delay(.2 * p1).to(.9 * p1, {
        opacity: 0
      }).start();
      cc.tween(_bZz).to(p1, {
        scale: .5,
        opacity: 0
      }, {
        easing: "backIn"
      }).call(function () {
        _bWI._blocker.active = false;
        _bWI.node.active = false;
        _bWI.onHide(p2);
        p3(null);
        _bWI._finishCallback && _bWI._finishCallback();
      }).start();
      _bWI._handlerViewClose();
    });
  };
  _ctor.prototype._handlerViewClose = function () {
    if (null == this._params) {
      cc.error("BasePopup this,this._params == null");
    } else {
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_POPUP_CLOSE, this._params.info);
    }
  };
  _ctor.prototype.hideRemove = function (p1, p2) {
    undefined === p1 && (p1 = .3);
    undefined === p2 && (p2 = false);
    var _cFL = this;
    this.hide(p1, p2).then(function () {
      _cFL.node.destroy();
    });
    this._handlerViewClose();
  };
  _ctor.prototype.setFinishCallback = function (p1) {
    this._finishCallback = p1;
  };
  _ctor.prototype.setOnloadFinishCallback = function (p1) {
    this._onLoadFinishCallback = p1;
  };
  _ctor.prototype.recordViewParams = function (p1) {
    this._params = p1;
  };
  _ctor.prototype.onShow = function () {};
  _ctor.prototype.onHide = function () {};
  _ctor.prototype.init = function () {};
  _ctor.prototype.updateDisplay = function () {};
  return cc__decorate([_0x5a6912], _ctor);
}($9BaseComponent.BaseComponent);
exports.BasePopup = exp_BasePopup;