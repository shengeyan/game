Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SpriteUtils = undefined;
var $9BundleUtils = require("BundleUtils");
var $9LoaderUtils = require("LoaderUtils");
var exp_SpriteUtils = function () {
  function _ctor() {}
  _ctor.setSpriteFrameBySpriteNode = function (p0, p1) {
    if (null != p0) {
      if (null != p1) {
        try {
          this.setSpriteFrame(p0, p1.getComponent(cc.Sprite).spriteFrame);
        } catch (_0x20c7cc) {
          cc.error("SpriteUtils 捕获错误:", _0x20c7cc);
        }
      } else {
        cc.error("SpriteUtils setSpriteFrameBySpriteNode node2 == null");
      }
    } else {
      cc.error("SpriteUtils setSpriteFrameBySpriteNode node1 == null");
    }
  };
  _ctor.setSpriteFrame = function (p0, p1) {
    try {
      if (null == p0) {
        return void cc.error("[SpriteUtils] node == null");
      }
      if (null == p1) {
        return void cc.error("[SpriteUtils] spriteFrame == null");
      }
      var _xa = p0.getComponent(cc.Sprite);
      if (null == _xa) {
        cc.error("SpriteUtils] cc.Sprite == null");
      } else {
        _xa.spriteFrame = p1;
      }
    } catch (_0x4971c9) {}
  };
  _ctor.setSpriteGray = function (p0, p1) {
    var _De = p0.getComponent(cc.Sprite);
    if (_De) {
      this.setGrayMaterial(_De, p1);
    } else {
      cc.error("[SpriteUtils] com == null");
    }
  };
  _ctor.setGrayMaterial = function (p0, p1) {
    p0.setMaterial(0, p1 ? cc.Material.getBuiltinMaterial(cc.Material.BUILTIN_NAME.GRAY_SPRITE.toString()) : cc.Material.getBuiltinMaterial(cc.Material.BUILTIN_NAME.SPRITE.toString()));
  };
  _ctor.setNetSpriteFrame = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    if (null != p0) {
      this.loadNetSpriteFrame(p1, function (p3, p4) {
        if (p3) {
          p2 && p2(new Error("加载精灵帧失败"), null);
        } else {
          try {
            p0.getComponent(cc.Sprite).spriteFrame = p4;
          } catch (_0x93580b) {
            cc.error("setNetSpriteFrame err: ", p0.name, _0x93580b);
          }
          p2 && p2(null, p4);
        }
      });
    } else {
      cc.error("SpriteUtils node == null");
    }
  };
  _ctor.loadNetSpriteFrame = function (p0, p1) {
    undefined === p1 && (p1 = null);
    if (null != p0) {
      $9LoaderUtils.LoaderUtils.loadRemote(p0, cc.Texture2D, function (p2, p3) {
        if (p2) {
          cc.error("SpriteUtils error = ", p2);
          return void (p1 && p1(new Error("加载远程资源失败:" + p0), null));
        }
        p1 && p1(null, new cc.SpriteFrame(p3));
      });
    } else {
      cc.error("SpriteUtils url == null");
    }
  };
  _ctor.loadInnerBundleSpriteFrame = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    if (null != p0) {
      if (null != p1) {
        $9BundleUtils.BundleUtils.loadBundleInnerResByBundleName(p0, p1, cc.Texture2D, function (p3, p4) {
          if (p3) {
            cc.error("SpriteUtils error = ", p3);
            return void (p2 && p2(new Error("加载远程 资源失败:" + p1), null));
          }
          p2 && p2(null, new cc.SpriteFrame(p4));
        });
      } else {
        cc.error("SpriteUtils url == null");
      }
    } else {
      cc.error("SpriteUtils bundleName == null");
    }
  };
  _ctor.setSpriteFrameScaleInfo = function (p0, p1, p2, p3, p4) {
    if (null != p0) {
      var _bDv = p0.getComponent(cc.Sprite);
      if (null != _bDv) {
        var _bFl = _bDv.spriteFrame;
        if (null != _bFl) {
          _bFl.insetLeft = p1;
          _bFl.insetRight = p2;
          _bFl.insetTop = p3;
          _bFl.insetBottom = p4;
        } else {
          cc.error("SpriteUtils spriteFrame == null,需要先设置精灵帧才能设置九宫格信息");
        }
      } else {
        cc.error("SpriteUtils com == null");
      }
    } else {
      cc.error("SpriteUtils node == null");
    }
  };
  _ctor.setResourceSprite = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    cc.resources.load(p1, cc.SpriteFrame, null, function (p3, p4) {
      if (p3) {
        cc.error("SpriteUtils path, err = ", p1, p3);
      } else {
        _ctor.setSpriteFrame(p0, p4);
        p2 && p2(p0, p4);
      }
    });
  };
  _ctor.setBundleSprite = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = null);
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleName(p1, p2, cc.SpriteFrame, function (p4, p5) {
      if (p4) {
        cc.error("SpriteUtils path, err = ", p2, JSON.stringify(Object.keys(p4)));
      } else {
        _ctor.setSpriteFrame(p0, p5);
        p3 && p3(p0, p5);
      }
    });
  };
  return _ctor;
}();
exports.SpriteUtils = exp_SpriteUtils;