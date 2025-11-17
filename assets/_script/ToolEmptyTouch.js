Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EventType = exports.ToolEmptyTouch = undefined;
var _0xe14c17;
var exp_ToolEmptyTouch = function () {
  function _ctor(p0, p1, p2) {
    undefined === p1 && (p1 = {});
    undefined === p2 && (p2 = null);
    this.initY = -1;
    this.initX = -1;
    this.downY = -1;
    this.downX = -1;
    this.isDown = false;
    this.downTime = -1;
    this.timeId = -1;
    this.clickTimeId = -1;
    this._clickCount = 0;
    this.initIndex = -1;
    this.curIndex = -1;
    this.node = null;
    this.polygonCollider = null;
    this.param = null;
    this.mapRoot = null;
    this.typeMaps = null;
    this.node = p0;
    this.polygonCollider = p0.getComponent(cc.PolygonCollider);
    this.param = Object.assign({
      canY: false,
      canX: false,
      needX: 80,
      needY: 80,
      needReset: false,
      autoDestroy: false,
      longTouchTime: 1500,
      clickCount: 0,
      clickDuration: 0,
      scaleRatio: 1
    }, p1);
    this.mapRoot = p2;
    this.initIndex = p0.getSiblingIndex();
    this.curIndex = this.initIndex;
  }
  _ctor.prototype.start = function () {
    this.initY = this.node.y;
    this.initX = this.node.x;
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    return this;
  };
  _ctor.prototype.stop = function () {
    this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    if (this.typeMaps) {
      for (var _Qd in this.typeMaps) {
        this.node.targetOff(_Qd);
      }
    }
    this.typeMaps = null;
  };
  _ctor.prototype.onTouchStart = function (p0) {
    var _TQ = this;
    var _Us = p0.getTouches();
    if (_Us && 1 == _Us.length) {
      this.isDown = this.checkNodeDown(p0);
      if (this.isDown) {
        this.checkStopPropagation(p0), this.downY = p0.getLocationY(), this.downX = p0.getLocationX(), this.downTime = Date.now(), this.timeId >= 0 && clearTimeout(this.timeId), this.timeId = setTimeout(function () {
          _TQ.emit(_0xe14c17.LONG_TOUCH, p0);
        }, this.param.longTouchTime), this.param.onTouchStart && this.param.onTouchStart(this, p0);
      }
    }
  };
  _ctor.prototype.onTouchMove = function (p0) {
    var _bhm;
    var _bhH = p0.getTouches();
    if (_bhH && 1 == _bhH.length) {
      this.checkStopPropagation(p0);
      _bhm = this.mapRoot ? 1 / this.mapRoot.scale : this.param.scaleRatio || 1;
      this.param.canY && (this.node.y += p0.getDeltaY() * _bhm);
      this.param.canX && (this.node.x += p0.getDeltaX() * _bhm);
      if (this.param.canX && this.param.canY && false !== this.param.needChangeIndex && this.curIndex != this.node.parent.children.length - 1) {
        this.node.setSiblingIndex(this.node.parent.children.length - 1), this.curIndex = this.node.parent.children.length - 1;
      }
      if (this.param.onTouchMove) {
        p0.stopPropagation(), this.param.onTouchMove(this, p0);
      }
    }
  };
  _ctor.prototype.onTouchEnd = function (p0) {
    var _byy = this;
    var _bza = p0.getTouches();
    if (!(_bza && _bza.length > 1)) {
      this.checkStopPropagation(p0);
      var _bBO = p0.getLocationY() - this.downY;
      var _bCZ = p0.getLocationX() - this.downX;
      var _bEk = this.param.needY || 80;
      var _bFf = this.param.needX || 80;
      var _bGb = Date.now();
      if (Math.abs(_bBO) >= _bEk) {
        if (_bBO > 0) {
          this.emit(_0xe14c17.MOVE_UP, p0);
        } else {
          this.emit(_0xe14c17.MOVE_DOWN, p0);
        }
      } else if (Math.abs(_bCZ) >= _bFf) {
        if (_bCZ > 0) {
          this.emit(_0xe14c17.MOVE_RIGHT, p0);
        } else {
          this.emit(_0xe14c17.MOVE_LEFT, p0);
        }
      } else if (this.downTime > 0 && _bGb - this.downTime <= 300) {
        this.param.clickDuration && this.param.clickCount && (this._clickCount++, this._clickCount >= this.param.clickCount && this.clickTimeId >= 0 && (this._clickCount = 0, clearTimeout(this.clickTimeId), this.clickTimeId = -1, this.emit(_0xe14c17.CLICK_COUNT, p0)), this.clickTimeId < 0 && (this.clickTimeId = setTimeout(function () {
          if (_byy.clickTimeId >= 0) {
            _byy._clickCount = 0;
            clearTimeout(_byy.clickTimeId);
            _byy.clickTimeId = -1;
          }
        }, this.param.clickDuration))), this.emit(_0xe14c17.CLICK, p0), this.param.autoDestroy && this.stop();
      }
      if (this.curIndex != this.initIndex) {
        this.node.setSiblingIndex(this.initIndex);
        this.curIndex = this.initIndex;
      }
      this.param.onTouchEnd && this.param.onTouchEnd(this, p0);
      this.timeId >= 0 && clearTimeout(this.timeId);
      this.timeId = -1;
      this.downTime = -1;
      this.emit(_0xe14c17.TOUCH_END, p0);
      if (this.param.needReset) {
        this.node.x = this.initX;
        this.node.y = this.initY;
      }
    }
  };
  _ctor.prototype.resetPosition = function (p0, p1) {
    undefined === p0 && (p0 = {
      x: this.initX,
      y: this.initY
    });
    undefined === p1 && (p1 = .2);
    var _crX = new cc.Vec3(p0.x, p0.y);
    if (p1) {
      cc.tween(this.node).to(.2, {
        position: _crX
      }).start();
    } else {
      this.node.setPosition(this.initX, this.initY);
    }
  };
  _ctor.prototype.on = function (p0, p1) {
    var _cyd = this;
    this.typeMaps || (this.typeMaps = {});
    this.typeMaps[p0] = 1;
    this.node.on(p0, function () {
      p1 && p1(_cyd, arguments[1]);
    });
    return this;
  };
  _ctor.prototype.once = function (p0, p1) {
    var _cEa = this;
    this.typeMaps || (this.typeMaps = {});
    this.typeMaps[p0] = 1;
    this.node.once(p0, function () {
      p1 && p1(_cEa, arguments[1]);
    });
    return this;
  };
  _ctor.prototype.emit = function (p0, p1) {
    this.node && this.node.emit(p0, this, p1);
    return this;
  };
  _ctor.prototype.checkStopPropagation = function (p0) {
    if (this.param.canX || this.param.canY || this.param.needStop) {
      p0.stopPropagation();
    } else if (this.typeMaps && (this.typeMaps.move_up || this.typeMaps.move_down || this.typeMaps.move_right || this.typeMaps.move_left)) {
      p0.stopPropagation();
    } else {
      this.node && (this.node.hasEventListener("move_up") || this.node.hasEventListener("move_down") || this.node.hasEventListener("move_right") || this.node.hasEventListener("move_left")) && p0.stopPropagation();
    }
  };
  _ctor.prototype.checkNodeDown = function (p0) {
    if (this.polygonCollider) {
      var _cZu = this.polygonCollider.points;
      var _dav = this.polygonCollider.offset;
      var _dbw = this.node.convertToNodeSpaceAR(p0.getLocation());
      _dbw.x -= _dav.x;
      _dbw.y -= _dav.y;
      return cc.Intersection.pointInPolygon(_dbw, _cZu);
    }
    return true;
  };
  _ctor.prototype.destroy = function () {
    this.stop();
    this.node = null;
    this.polygonCollider = null;
  };
  return _ctor;
}();
exports.ToolEmptyTouch = exp_ToolEmptyTouch;
(function (p0) {
  p0.MOVE_UP = "move_up";
  p0.MOVE_DOWN = "move_down";
  p0.MOVE_RIGHT = "move_right";
  p0.MOVE_LEFT = "move_left";
  p0.CLICK = "click";
  p0.CLICK_COUNT = "click_count";
  p0.LONG_TOUCH = "long_touch";
  p0.TOUCH_END = "touch_end";
})(_0xe14c17 = exports.EventType || (exports.EventType = {}));