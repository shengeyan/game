var _0x41f;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var _0x1cd9c7;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var ccp_disallowMultiple = cc__decorator.disallowMultiple;
var ccp_menu = cc__decorator.menu;
var ccp_executionOrder = cc__decorator.executionOrder;
(function (p0) {
  p0[p0.NONE = 0] = "NONE";
  p0[p0.TOGGLE = 1] = "TOGGLE";
  p0[p0.SWITCH = 2] = "SWITCH";
})(_0x1cd9c7 || (_0x1cd9c7 = {}));
var def_ListItem = function (p0) {
  function _ctor() {
    var _Vw = null !== p0 && p0.apply(this, arguments) || this;
    _Vw.icon = null;
    _Vw.title = null;
    _Vw.selectedMode = _0x1cd9c7.NONE;
    _Vw.selectedFlag = null;
    _Vw.selectedSpriteFrame = null;
    _Vw._unselectedSpriteFrame = null;
    _Vw.adaptiveSize = false;
    _Vw._selected = false;
    _Vw._eventReg = false;
    return _Vw;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "selected", {
    get() {
      return this._selected;
    },
    set(p1) {
      this._selected = p1;
      if (this.selectedFlag) {
        switch (this.selectedMode) {
          case _0x1cd9c7.TOGGLE:
            this.selectedFlag.active = p1;
            break;
          case _0x1cd9c7.SWITCH:
            var _bmE = this.selectedFlag.getComponent(cc.Sprite);
            _bmE && (_bmE.spriteFrame = p1 ? this.selectedSpriteFrame : this._unselectedSpriteFrame);
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "btnCom", {
    get() {
      this._btnCom || (this._btnCom = this.node.getComponent(cc.Button));
      return this._btnCom;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onLoad = function () {
    if (this.selectedMode == _0x1cd9c7.SWITCH) {
      var _byA = this.selectedFlag.getComponent(cc.Sprite);
      _byA && (this._unselectedSpriteFrame = _byA.spriteFrame);
    }
  };
  _ctor.prototype.onDestroy = function () {
    this.node.off(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
  };
  _ctor.prototype._registerEvent = function () {
    if (!this._eventReg) {
      this.btnCom && this.list.selectedMode > 0 && this.btnCom.clickEvents.unshift(this.createEvt(this, "onClickThis"));
      this.adaptiveSize && this.node.on(cc.Node.EventType.SIZE_CHANGED, this._onSizeChange, this);
      this._eventReg = true;
    }
  };
  _ctor.prototype._onSizeChange = function () {
    this.list._onItemAdaptive(this.node);
  };
  _ctor.prototype.createEvt = function (p1, p2, p3) {
    undefined === p3 && (p3 = null);
    if (p1.isValid) {
      p1.comName = p1.comName || p1.name.match(/\<(.*?)\>/g).pop().replace(/\<|>/g, "");
      var _bSq = new cc.Component.EventHandler();
      _bSq.target = p3 || p1.node;
      _bSq.component = p1.comName;
      _bSq.handler = p2;
      return _bSq;
    }
  };
  _ctor.prototype.showAni = function (p1, p2, p3) {
    var _bYx;
    var _bYS = this;
    switch (p1) {
      case 0:
        _bYx = cc.tween(_bYS.node).to(.2, {
          scale: .7
        }).by(.3, {
          y: 2 * _bYS.node.height
        });
        break;
      case 1:
        _bYx = cc.tween(_bYS.node).to(.2, {
          scale: .7
        }).by(.3, {
          x: 2 * _bYS.node.width
        });
        break;
      case 2:
        _bYx = cc.tween(_bYS.node).to(.2, {
          scale: .7
        }).by(.3, {
          y: -2 * _bYS.node.height
        });
        break;
      case 3:
        _bYx = cc.tween(_bYS.node).to(.2, {
          scale: .7
        }).by(.3, {
          x: -2 * _bYS.node.width
        });
        break;
      default:
        _bYx = cc.tween(_bYS.node).to(.3, {
          scale: .1
        });
    }
    (p2 || p3) && _bYx.call(function () {
      if (p3) {
        _bYS.list._delSingleItem(_bYS.node);
        for (var _ctE = _bYS.list.displayData.length - 1; _ctE >= 0; _ctE--) {
          if (_bYS.list.displayData[_ctE].id == _bYS.listId) {
            _bYS.list.displayData.splice(_ctE, 1);
            break;
          }
        }
      }
      p2();
    });
    _bYx.start();
  };
  _ctor.prototype.onClickThis = function () {
    this.list.selectedId = this.listId;
  };
  cc__decorate([ccp_property({
    type: cc.Sprite,
    // tooltip: false
  })], _ctor.prototype, "icon", undefined);
  cc__decorate([ccp_property({
    type: cc.Label,
    // tooltip: false
  })], _ctor.prototype, "title", undefined);
  cc__decorate([ccp_property({
    type: cc.Enum(_0x1cd9c7),
    // tooltip: false
  })], _ctor.prototype, "selectedMode", undefined);
  cc__decorate([ccp_property({
    type: cc.Node,
    // tooltip: false,
    visible() {
      return this.selectedMode > _0x1cd9c7.NONE;
    }
  })], _ctor.prototype, "selectedFlag", undefined);
  cc__decorate([ccp_property({
    type: cc.SpriteFrame,
    // tooltip: false,
    visible() {
      return this.selectedMode == _0x1cd9c7.SWITCH;
    }
  })], _ctor.prototype, "selectedSpriteFrame", undefined);
  cc__decorate([ccp_property({
    // tooltip: false
  })], _ctor.prototype, "adaptiveSize", undefined);
  return cc__decorate([ccp_ccclass, ccp_disallowMultiple(), ccp_menu("自定义组件/List Item"), ccp_executionOrder(-5001)], _ctor);
}(cc.Component);
exports.default = def_ListItem;