Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ImageManager = undefined;
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var exp_ImageManager = function () {
  function _ctor() {
    this.isWeChat = $9PlatformUtils.PlatformUtils.isWechat();
    cc.log("ImageManager constructor");
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.getNetWorkTexture2D = function (p0) {
    return cc.loader.getRes(p0);
  };
  _ctor.prototype.newNetWorkSpriteFrame = function (p0) {
    return new cc.SpriteFrame(this.getNetWorkTexture2D(p0));
  };
  _ctor.prototype.downloadDomImage = function (p0, p1) {
    undefined === p1 && (p1 = null);
    var _sy = new Image();
    _sy.src = p0;
    _sy.crossOrigin = "anonymous";
    _sy.onload = function () {
      var _vu = new cc.Texture2D();
      _vu.initWithElement(_sy);
      p1 && p1(null, _vu);
    };
    _sy.onerror = function () {
      p1 && p1(new Error(cc.debug.getError(4930, p0)), null);
    };
  };
  _ctor.prototype.setNetWorkTexture2D = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    if (p0) {
      var _Ei = null;
      var _EM = cc.loader.getRes(p0);
      p1 && (_Ei = p1 instanceof cc.Sprite ? p1 : p1.getComponent(cc.Sprite));
      var _HY = false;
      var _ID = function _0x324fbb(p3, p4) {
        if (!_HY) {
          if (!p3 && p4 && _Ei && _Ei.node) {
            _Ei.spriteFrame = new cc.SpriteFrame(), _Ei.spriteFrame.setTexture(p4);
          }
          p2 && p2(p3, p4);
          _HY = true;
        }
      };
      if (_EM) {
        _ID(null, _EM);
      } else {
        var _RQ = this;
        p0.substring(p0.length - 3);
        var _Tx = 0;
        var _Ua = true;
        cc.sys.OPPO_GAME && cc.sys.OPPO_GAME === cc.sys.platform && (_Ua = false);
        (function _0x4ec91f() {
          if ($9PlatformUtils.PlatformUtils.isWebMobile() || $9PlatformUtils.PlatformUtils.isAndroid() || $9PlatformUtils.PlatformUtils.isIOS()) {
            cc.assetManager.loadRemote(p0, {
              ext: ".png",
              cacheEnabled: $9PlatformUtils.PlatformUtils.isAndroid() || $9PlatformUtils.PlatformUtils.isIOS()
            }, function (p3, p4) {
              if (_Ua) {
                if (p3) {
                  if (++_Tx < 3) {
                    cc.warn("因图片请求失败: ", p3, " 将自动重新加载 ", _Tx);
                    setTimeout(function () {
                      _0x4ec91f();
                    }, 100);
                  } else {
                    _ID(p3, p4);
                    cc.error("因图片请求连续多次失败，不再继续: ", p3);
                  }
                } else {
                  _ID(p3, p4);
                  _Tx = 0;
                }
              } else {
                _ID(p3, p4);
              }
            });
          } else {
            _RQ.downloadDomImage(p0, function (p3, p4) {
              if (_Ua) {
                if (p3) {
                  _ID(p3, p4);
                } else {
                  cc.loader._cache[p0] = p4;
                  p4._imageSrc = p0;
                  _ID(p3, p4);
                  _Tx = 0;
                }
              } else {
                _ID(p3, p4);
              }
            });
          }
        })();
      }
    }
  };
  return _ctor;
}();
exports.ImageManager = exp_ImageManager;