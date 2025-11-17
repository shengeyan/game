Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ToastManager = undefined;
var $9Instance = require("Instance");
var exp_ToastManager = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.show = function (p0, p1, p2, p3) {
    undefined === p1 && (p1 = null);
    undefined === p2 && (p2 = 1);
    undefined === p3 && (p3 = cc.v3());
    cc.resources.load("Toast/Toast", cc.Prefab, function (p4, p5) {
      if (p4) {
        cc.error("ToastManager cc.loader.loadRes Toast ERROR: ", p4);
      } else {
        try {
          var _qV = cc.director.getScene().getComponentInChildren(cc.Canvas).node;
          var _sI = cc.instantiate(p5);
          _qV.addChild(_sI, cc.macro.MAX_ZINDEX);
          p1 && (_sI.getChildByName("text").color = p1);
          _sI.getChildByName("text").getComponent(cc.Label).string = p0;
          _sI.position = p3;
          _sI.scale = 0;
          setTimeout(function () {
            var _Au = _sI.getChildByName("text").getContentSize();
            _sI.setContentSize(cc.size(_Au.width + 60, _Au.height + 10));
            cc.tween(_sI).to(.2, {
              scale: 1
            }, {
              easing: "backOut"
            }).delay(p2).to(.2, {
              scale: 0
            }).call(function () {
              _sI && _sI.destroy();
            }).start();
          }, 100);
        } catch (_0x2e468f) {
          cc.error("ToastManager show err", _0x2e468f);
        }
      }
    });
  };
  _ctor.prototype.showRichText = function (p0, p1, p2) {
    undefined === p1 && (p1 = 1);
    undefined === p2 && (p2 = cc.v3());
    cc.resources.load("Toast/Toast2", cc.Prefab, function (p3, p4) {
      if (p3) {
        cc.error("ToastManager cc.loader.loadRes Toast ERROR: ", p3);
      } else {
        try {
          var _Uq = cc.director.getScene().getComponentInChildren(cc.Canvas).node;
          var _Wd = cc.instantiate(p4);
          _Uq.addChild(_Wd, cc.macro.MAX_ZINDEX);
          _Wd.getChildByName("text").getComponent(cc.RichText).string = p0;
          _Wd.position = p2;
          _Wd.scale = 0;
          setTimeout(function () {
            var _bcr = _Wd.getChildByName("text").getContentSize();
            _Wd.setContentSize(cc.size(_bcr.width + 60, _bcr.height + 10));
            cc.tween(_Wd).to(.2, {
              scale: 1
            }, {
              easing: "backOut"
            }).delay(p1).to(.2, {
              scale: 0
            }).call(function () {
              _Wd && _Wd.destroy();
            }).start();
          }, 100);
        } catch (_0xe23d9c) {
          cc.error("ToastManager show err", _0xe23d9c);
        }
      }
    });
  };
  _ctor.prototype.showBlockInput = function (p0) {
    cc.resources.load("Toast/BlockInput", cc.Prefab, function (p1, p2) {
      if (p1) {
        cc.error("ToastManager cc.loader.loadRes BlockInput ERROR: ", p1);
      } else {
        try {
          if (cc.find("Canvas/BlockInput")) {
            return;
          }
          var _bvG = cc.director.getScene().getComponentInChildren(cc.Canvas).node;
          var _bxt = cc.instantiate(p2);
          _bvG.addChild(_bxt, cc.macro.MAX_ZINDEX);
          p0 && (_bxt.getChildByName("text").getComponent(cc.Label).string = p0);
        } catch (_0x6b4501) {
          cc.error("ToastManager showBlockInput err", _0x6b4501);
        }
      }
    });
  };
  _ctor.prototype.hideBlockInput = function () {
    var _bFn = cc.find("Canvas/BlockInput");
    _bFn && _bFn.destroy();
  };
  return _ctor;
}();
exports.ToastManager = exp_ToastManager;