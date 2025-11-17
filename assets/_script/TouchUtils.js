Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TouchUtils = undefined;
var $9NodeUtils = require("NodeUtils");
var $9AudioManager = require("AudioManager");
var $9TimeUtils = require("TimeUtils");
var $9ActionUtils = require("ActionUtils");
var exp_TouchUtils = function () {
  function _ctor() {}
  _ctor.prototype.isClick = function (p0, p1) {
    undefined === p1 && (p1 = 8);
    return p0.getStartLocation().sub(p0.getLocation()).mag() <= p1;
  };
  _ctor.prototype.removeAllTouch = function (p0) {
    p0.off(cc.Node.EventType.TOUCH_START);
    p0.off(cc.Node.EventType.TOUCH_MOVE);
    p0.off(cc.Node.EventType.TOUCH_END);
    p0.off(cc.Node.EventType.TOUCH_CANCEL);
  };
  _ctor.prototype.followTouch = function (p0, p1) {
    undefined === p1 && (p1 = cc.v2());
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_MOVE, function (p2) {
        $9NodeUtils.NodeUtils.setWorldPos(p0, p2.getLocation().add(p1));
      });
    } else {
      cc.error("TouchUtils followTouch  node == null");
    }
  };
  _ctor.prototype.followTouchOffset = function (p0, p1, p2) {
    undefined === p1 && (p1 = cc.v2());
    undefined === p2 && (p2 = null);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_MOVE, function (p3) {
        var _FH = p3.getDelta();
        p0.x += _FH.x + p1.x;
        p0.y += _FH.y + p1.y;
        p2 && p2(p0);
      });
    } else {
      cc.error("TouchUtils followTouch  node == null");
    }
  };
  _ctor.prototype.touchLayerTargetFollow = function (p0, p1, p2, p3) {
    undefined === p2 && (p2 = cc.v2());
    undefined === p3 && (p3 = null);
    if (p0 && p1) {
      p0.on(cc.Node.EventType.TOUCH_MOVE, function (p4) {
        var _RE = p4.getLocation().add(p2);
        if ($9NodeUtils.NodeUtils.getBoundingBox(p1).contains(_RE)) {
          $9NodeUtils.NodeUtils.setWorldPos(p1, _RE);
          p3 && p3();
        }
      });
    } else {
      cc.error("TouchUtils touchLayerTargetFollow  layer == null || target == null");
    }
  };
  _ctor.prototype.beginTouch = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_START, function (p2) {
        p1 && p1(p2);
      });
    } else {
      cc.error("TouchUtils endTouch node == null");
    }
  };
  _ctor.prototype.beginTouchS = function (p0, p1, p2) {
    undefined === p1 && (p1 = "click");
    undefined === p2 && (p2 = null);
    this.beginTouch(p0, function () {
      $9AudioManager.AudioManager.getInstance().playSound(p1);
      p2 && p2();
    });
  };
  _ctor.prototype.endTouch = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_END, function (p2) {
        p1 && p1(p2);
      });
    } else {
      cc.error("TouchUtils endTouch  node == null");
    }
  };
  _ctor.prototype.endTouchWithoutCancel = function (p0, p1, p2) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = 10);
    if (p0) {
      var _byi = null;
      p0.on(cc.Node.EventType.TOUCH_START, function () {
        _byi = p0.position;
      });
      p0.on(cc.Node.EventType.TOUCH_END, function (p3) {
        p0.position.sub(_byi).mag() <= p2 && p1 && p1(p3);
      });
    } else {
      cc.error("TouchUtils endTouch  node == null");
    }
  };
  _ctor.prototype.endTouchWithCancel = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_END, function (p2) {
        p1 && p1(p2);
      });
      p0.on(cc.Node.EventType.TOUCH_CANCEL, function (p2) {
        p1 && p1(p2);
      });
    } else {
      cc.error("TouchUtils endTouch node == null");
    }
  };
  _ctor.prototype.endTouchLimitTime = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    if (p0) {
      var _bTe = -1;
      p0.on(cc.Node.EventType.TOUCH_END, function (p3) {
        var _bVd = $9TimeUtils.TimeUtils.getTimeSec();
        if (_bVd < _bTe) {
          cc.error("TouchUtils 时间未到 还差: ", _bTe - _bVd, " 秒");
        } else {
          _bTe = _bVd + p1;
          p2 && p2(p3);
        }
      });
    } else {
      cc.error("TouchUtils endTouch node == null");
    }
  };
  _ctor.prototype.longTouchMulTrigger = function (p0, p1, p2, p3) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = .2);
    undefined === p3 && (p3 = .2);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_START, function () {
        $9ActionUtils.ActionUtils.sequence(p0, cc.delayTime(p3), cc.callFunc(function () {
          $9ActionUtils.ActionUtils.repeat(p0, cc.callFunc(function () {
            p1 && p1();
          }), cc.delayTime(p2));
        }));
      });
      p0.on(cc.Node.EventType.TOUCH_END, function () {
        p0.stopAllActions();
      });
      p0.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        p0.stopAllActions();
      });
    } else {
      cc.error("TouchUtils endTouch  node == null");
    }
  };
  _ctor.prototype.endTouchToOriginPos = function (p0) {
    if (p0) {
      var _cwK = $9NodeUtils.NodeUtils.getWorldPos(p0);
      p0.on(cc.Node.EventType.TOUCH_END, function () {
        $9NodeUtils.NodeUtils.setWorldPos(p0, _cwK);
      });
    } else {
      cc.error("TouchUtils endTouch node == null");
    }
  };
  _ctor.prototype.endTouchToOriginPosWithCallback = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (p0) {
      var _cFD = $9NodeUtils.NodeUtils.getWorldPos(p0);
      p0.on(cc.Node.EventType.TOUCH_START, function () {
        _cFD = $9NodeUtils.NodeUtils.getWorldPos(p0);
      });
      p0.on(cc.Node.EventType.TOUCH_END, function () {
        if (null == p1) {
          cc.warn("TouchUtils 没有传参 judgeCallback,默认返回原来的位罿");
          return void $9NodeUtils.NodeUtils.setWorldPos(p0, _cFD);
        }
        p1(p0) && $9NodeUtils.NodeUtils.setWorldPos(p0, _cFD);
      });
    } else {
      cc.error("TouchUtils endTouch node == null");
    }
  };
  _ctor.prototype.touchMove = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (p0) {
      p0.on(cc.Node.EventType.TOUCH_MOVE, function (p2) {
        p1 && p1(p2);
      });
    } else {
      cc.error("TouchUtils followTouch node == null");
    }
  };
  _ctor.prototype.click = function (p0, p1, p2) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = 10);
    var _dcB = null;
    this.beginTouch(p0, function () {
      _dcB = $9NodeUtils.NodeUtils.getWorldPos(p0);
    });
    this.endTouch(p0, function (p3) {
      p1 && p1($9NodeUtils.NodeUtils.getWorldPos(p0).sub(_dcB).mag() <= p2, p3);
    });
  };
  _ctor.prototype.beginTouchChangeParent = function (p0, p1) {
    if (null != p0) {
      var _dlq = p0.parent;
      this.beginTouch(p0, function () {
        p0.parent = p1;
      });
      this.endTouch(p0, function () {
        p0.parent = _dlq;
      });
    } else {
      cc.error("TouchUtils endTouch  node == null");
    }
  };
  _ctor.prototype.doubleClick = function (p0, p1, p2, p3) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = .2);
    undefined === p3 && (p3 = 10);
    var _dws = new $9TimeUtils.OverTimeRecorder(p2);
    var _dxF = 0;
    this.click(p0, function (p4, p5) {
      if (p4) {
        if (_dws.mark()) {
          _dxF = 1;
        } else if (0 != _dxF) {
          _dws.clear();
          _dxF = 0;
          p1 && p1(p5);
        } else {
          _dxF++;
        }
      } else {
        _dxF = 0;
      }
    }, p3);
  };
  return _ctor;
}();
exports.TouchUtils = exp_TouchUtils;