Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ActionUtils = undefined;
var $9NodeUtils = require("NodeUtils");
var exp_ActionUtils = function () {
  function _ctor() {}
  _ctor.tweenTo = function (p0, p1, p2) {
    cc.tween(p0).then(cc.tween().to(p1, p2, {
      easing: "cubicOut"
    })).start();
  };
  _ctor.tweenBy = function (p0, p1, p2) {
    cc.tween(p0).then(cc.tween().by(p1, p2)).start();
  };
  _ctor.sequence = function (p0) {
    var _nr = [];
    for (var _nW = 1; _nW < arguments.length; _nW++) {
      _nr[_nW - 1] = arguments[_nW];
    }
    p0.runAction(cc.sequence(_nr));
  };
  _ctor.repeat = function (p0) {
    var _sB = [];
    for (var _tg = 1; _tg < arguments.length; _tg++) {
      _sB[_tg - 1] = arguments[_tg];
    }
    p0.runAction(cc.repeatForever(cc.sequence(_sB)));
  };
  _ctor.repeatPosition = function (p0, p1, p2) {
    var _yH = this;
    undefined === p2 && (p2 = .2);
    cc.tween(p0).by(p2, {
      position: p1
    }).by(p2, {
      position: cc.v3(-p1.x, -p1.y)
    }).call(function () {
      _yH.repeatPosition(p0, p1, p2);
    }).start();
  };
  _ctor.moveToBySpeed = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = null);
    var _HY = function _0x11446a() {
      var _IT = cc.v2(p1.x - p0.x, p1.y - p0.y);
      var _KA = _IT.mag();
      _IT = cc.v2(_IT.x / _KA, _IT.y / _KA);
      p2 *= cc.director.getDeltaTime();
      _IT.mulSelf(p2);
      p0.x += _IT.x;
      p0.y += _IT.y;
      p3 && p3();
    };
    this.repeat(p0, cc.callFunc(_HY), cc.callFunc(_HY));
  };
  _ctor.fadeIn = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    p0.opacity = 0;
    this.sequence(p0, cc.fadeIn(p1), cc.callFunc(function () {
      p2 && p2();
    }));
  };
  _ctor.fadeOut = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    this.sequence(p0, cc.fadeOut(p1), cc.callFunc(function () {
      p2 && p2();
    }));
  };
  _ctor.fadeInAndScaleTo = function (p0, p1, p2, p3, p4) {
    undefined === p2 && (p2 = 1);
    undefined === p3 && (p3 = 1);
    undefined === p4 && (p4 = null);
    p0.opacity = 0;
    p0.runAction(cc.fadeIn(p1));
    p0.scale = p2;
    this.sequence(p0, cc.scaleTo(p1, p3), cc.callFunc(function () {
      p4 && p4();
    }));
  };
  _ctor.rotation = function (p0, p1, p2, p3, p4, p5) {
    undefined === p5 && (p5 = null);
    var _bpr = p4 - p3;
    var _bqk = _bpr > 0;
    p2 = _bpr / p2;
    p1.rotation = p3;
    p0.stopAllActions();
    this.repeat(p0, cc.delayTime(0.016666666666666666), cc.callFunc(function () {
      p1.rotation += p2 * 0.016666666666666666;
      if (_bqk) {
        if (p1.rotation >= p4) {
          p1.rotation = p4, p0.stopAllActions(), p5 && p5();
        }
      } else if (p1.rotation <= p4) {
        p1.rotation = p4, p5 && p5();
      }
    }));
  };
  _ctor.getWPosMoveAction = function (p0, p1, p2) {
    return cc.moveTo(p1, $9NodeUtils.NodeUtils.getLocalPos(p2, p0.parent));
  };
  _ctor.repeatScale = function (p0, p1, p2, p3, p4, p5) {
    undefined === p1 && (p1 = .5);
    undefined === p2 && (p2 = 1.2);
    undefined === p3 && (p3 = .5);
    undefined === p4 && (p4 = .8);
    undefined === p5 && (p5 = .5);
    cc.tween(p0).to(p1, {
      scale: p2
    }).to(p3, {
      scale: p4
    }).delay(p5).union().repeatForever().start();
  };
  _ctor.blink = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = null);
    this.sequence(p0, cc.blink(p1, p2), cc.callFunc(function () {
      p3 && p3();
    }));
  };
  _ctor.btnOptionTween = function (p0, p1, p2, p3, p4) {
    undefined === p1 && (p1 = 0);
    undefined === p2 && (p2 = .2);
    undefined === p3 && (p3 = .1);
    var _caB = p0.scale;
    p0.scale = 0;
    p0.parent.opacity = 255;
    p0.active = true;
    cc.tween(p0).delay(p1).to(p2, {
      scale: 1.2 * _caB
    }, {}).to(p3, {
      scale: 1 * _caB
    }, {}).call(function () {
      p4 && p4();
    }).start();
  };
  _ctor.popupsAction = function (p0, p1) {
    p0.forEach(function (p2) {
      p2.active = false;
    });
    p1.active = true;
    var _clo = p0.length;
    for (var _cmh = 0; _cmh < _clo; _cmh++) {
      var _cnu = null;
      _cmh == _clo - 1 && (_cnu = function _0x3aa8bb() {
        p1.active = false;
      });
      var _cqq = .3 + .1 * _cmh;
      _ctor.btnOptionTween(p0[_cmh], _cqq, .2, .1, _cnu);
    }
  };
  _ctor.scaleTo = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    p0.scale = 0;
    cc.tween(p0).to(p1, {
      scale: 1
    }, {
      easing: "fade"
    }).call(function () {
      p2 && p2();
    }).start();
  };
  _ctor.rotationForever = function (p0, p1, p2) {
    undefined === p1 && (p1 = .5);
    undefined === p2 && (p2 = 60);
    p0 && cc.tween(p0).by(p1, {
      angle: p2
    }).repeatForever().start();
  };
  return _ctor;
}();
exports.ActionUtils = exp_ActionUtils;