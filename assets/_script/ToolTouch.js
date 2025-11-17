Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ToolTouch = undefined;
var $9NodeUtils = require("NodeUtils");
var exp_ToolTouch = function () {
  function _ctor(p0, p1, p2, p3, p4, p5) {
    undefined === p1 && (p1 = false);
    undefined === p2 && (p2 = false);
    undefined === p3 && (p3 = 2);
    undefined === p4 && (p4 = .5);
    undefined === p5 && (p5 = null);
    this._touchNode = null;
    this._startPos = null;
    this._coefficient = .25;
    this._coefficient2 = .7;
    this._isScale = false;
    this._isMove = false;
    this._scaleMax = 2;
    this._scaleMin = .5;
    this._touchEndEvent = null;
    this._touchStartEvent = null;
    this._touchMoveCallback = null;
    this._touchNode = p0;
    this._isScale = p1;
    this._isMove = p2;
    this._scaleMax = p3;
    this._scaleMin = p4;
    this._touchMoveCallback = p5;
  }
  _ctor.prototype.initTouch = function () {
    this._touchNode.off(cc.Node.EventType.TOUCH_START);
    this._touchNode.off(cc.Node.EventType.TOUCH_MOVE);
    this._touchNode.off(cc.Node.EventType.TOUCH_END);
    this._touchNode.off(cc.Node.EventType.TOUCH_CANCEL);
    this._touchNode.off(cc.Node.EventType.MOUSE_WHEEL);
    this._touchNode.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this._touchNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this._touchNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this._touchNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    this._touchNode.on(cc.Node.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
  };
  _ctor.prototype.onTouchStart = function (p0) {
    this._startPos = p0.getLocation();
    this._touchStartEvent && this._touchStartEvent(p0.getLocation());
  };
  _ctor.prototype.onTouchMove = function (p0) {
    if (this.isMove) {
      var _QF = p0.getTouches();
      if (_QF.length >= 2 && this.isScale) {
        var _SE;
        var _Td = _QF[0];
        var _TR = _QF[1];
        var _UF = this._touchNode.parent.convertToNodeSpaceAR(_Td.getLocation()).sub(this._touchNode.parent.convertToNodeSpaceAR(_TR.getLocation()));
        var _XT = _Td.getDelta().sub(_TR.getDelta());
        _SE = Math.abs(_UF.x) > Math.abs(_UF.y) ? (_UF.x + _XT.x * this._coefficient) / _UF.x * this._touchNode.scale : (_UF.y + _XT.y * this._coefficient) / _UF.y * this._touchNode.scale;
        this._touchNode.scale = _SE < this.scaleMin ? this.scaleMin : _SE > this.scaleMax ? this.scaleMax : _SE;
        this._touchMoveCallback && this._touchMoveCallback();
      }
      1 == _QF.length && this.setRestrictPos(p0.getDeltaX() * this._coefficient2, p0.getDeltaY() * this._coefficient2);
      $9NodeUtils.NodeUtils.checkChildPos(this._touchNode);
    }
  };
  _ctor.prototype.setRestrictPos = function (p0, p1) {
    var _bnB = this._touchNode.parent;
    var _bov = this._touchNode.width * this._touchNode.scaleX;
    var _bpN = this._touchNode.height * this._touchNode.scaleY;
    var _brg = cc.v3(this._touchNode.x + p0, this._touchNode.y + p1);
    if (_bov >= _bnB.width) {
      _brg.x - _bov / 2 > -_bnB.width / 2 && (_brg.x = -_bnB.width / 2 + _bov / 2);
      _brg.x + _bov / 2 < _bnB.width / 2 && (_brg.x = _bnB.width / 2 - _bov / 2);
    } else {
      _brg.x - _bov / 2 < -_bnB.width / 2 && (_brg.x = -_bnB.width / 2 + _bov / 2);
      _brg.x + _bov / 2 > _bnB.width / 2 && (_brg.x = _bnB.width / 2 - _bov / 2);
    }
    if (_bpN >= _bnB.height) {
      _brg.y - _bpN / 2 > -_bnB.height / 2 && (_brg.y = -_bnB.height / 2 + _bpN / 2);
      _brg.y + _bpN / 2 < _bnB.height / 2 && (_brg.y = _bnB.height / 2 - _bpN / 2);
    } else {
      _brg.y - _bpN / 2 < -_bnB.height / 2 && (_brg.y = -_bnB.height / 2 + _bpN / 2);
      _brg.y + _bpN / 2 > _bnB.height / 2 && (_brg.y = _bnB.height / 2 - _bpN / 2);
    }
    this._touchNode.position = _brg;
  };
  _ctor.prototype.onTouchEnd = function (p0) {
    var _bPt = (this._touchNode.width * this._touchNode.scaleX - this._touchNode.parent.width) / 2;
    var _bRw = (this._touchNode.height * this._touchNode.scaleY - this._touchNode.parent.height) / 2;
    var _bTB = p0.getLocation();
    this._touchNode.x = cc.misc.clampf(Math.min(_bPt, -_bPt), this._touchNode.x, Math.max(_bPt, -_bPt));
    this._touchNode.y = cc.misc.clampf(Math.min(_bRw, -_bRw), this._touchNode.y, Math.max(_bRw, -_bRw));
    this._startPos && this._startPos.sub(_bTB).mag() >= 5 || this._touchEndEvent && this._touchEndEvent(_bTB);
  };
  _ctor.prototype.onMouseWheel = function (p0) {
    if (this.isScale) {
      cc.log("onMouseWheel =========>>>>>>>>");
      var _ceA = p0.getScrollY();
      var _cfw = this._touchNode.scale;
      var _cgr = this._touchNode.parent.width / this._touchNode.width;
      var _chR = this._touchNode.scale;
      _cfw = cc.misc.clampf(_cgr, _cfw + (_ceA > 0 ? .05 : -.05), 2);
      this._touchNode.scale = _cfw < this.scaleMin ? this.scaleMin : _cfw > this.scaleMax ? this.scaleMax : _cfw;
      if (0 != (_cfw = this._touchNode.scale - _chR)) {
        this._touchNode.x += this._touchNode.x * _cfw;
        this._touchNode.y += this._touchNode.y * _cfw;
      }
      $9NodeUtils.NodeUtils.checkChildPos(this._touchNode);
    }
  };
  Object.defineProperty(_ctor.prototype, "isScale", {
    get() {
      return this._isScale;
    },
    set(p0) {
      this._isScale = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isMove", {
    get() {
      return this._isMove;
    },
    set(p0) {
      this._isMove = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "scaleMax", {
    get() {
      return this._scaleMax;
    },
    set(p0) {
      this._scaleMax = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "scaleMin", {
    get() {
      return this._scaleMin;
    },
    set(p0) {
      this._scaleMin = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "touchStartEvent", {
    set(p0) {
      this._touchStartEvent = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "touchEndEvent", {
    set(p0) {
      this._touchEndEvent = p0;
    },
    enumerable: false,
    configurable: true
  });
  return _ctor;
}();
exports.ToolTouch = exp_ToolTouch;