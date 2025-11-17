Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BundleUtils = undefined;
var exp_BundleUtils = function () {
  function _ctor() {}
  _ctor.getBundle = function (p0) {
    return cc.assetManager.getBundle(p0);
  };
  _ctor.loadBundle = function (p0, p1) {
    var _il = this;
    var _iN = this.getBundle(p0);
    if (_iN) {
      p1 && p1(null, _iN);
    } else if (null != p0 && "" != p0) {
      cc.log("'BundleUtils loadBundle 开始加载bundle: ", p0);
      cc.assetManager.loadBundle(p0, function (p2, p3) {
        if (p2) {
          console.error("BundleUtils loadBundle 加载bundle失败 ", p0, p2);
          return void _il.loadBundle(p0, p1);
        }
        cc.log("BundleUtils loadBundle 完成加载bundle: ", p0);
        p1 && p1(p2, p3);
      });
    } else {
      console.error("BundleUtils loadBundle nameOrUrl = null");
    }
  };
  _ctor.loadBundleSync = function (p0) {
    var _ym = this;
    return new Promise(function (p1, p2) {
      _ym.loadBundle(p0, function (p3, p4) {
        if (p3) {
          p2(p3);
        } else {
          p1(p4);
        }
      });
    });
  };
  _ctor.loadBundleList = function (p0, p1) {
    undefined === p0 && (p0 = []);
    if (null == p0) {
      cc.error("BundleUtils loadBundleList bundleNameList == null ");
      return void (p1 && p1());
    }
    var _JF = p0.length;
    if (0 == _JF) {
      cc.warn("BundleUtils loadBundleList bundleNameList length == 0 ");
      return void (p1 && p1());
    }
    var _Nw = 0;
    var _NV = null;
    for (var _OC = 0; _OC < _JF; _OC++) {
      _NV = p0[_OC];
      this.loadBundle(_NV, function (p2) {
        if (p2) {
          cc.error("BundleUtils loadBundleList 加载bundle 失败 ", _NV, p2);
        } else {
          ++_Nw == _JF && p1 && p1();
        }
      });
    }
  };
  _ctor.loadBundleListOneByOne = function (p0, p1) {
    undefined === p0 && (p0 = []);
    if (null == p0) {
      console.error("BundleUtils loadBundleListOneByOne bundleNameList == null ");
      return void (p1 && p1());
    }
    var _bbX = p0.length;
    if (0 == _bbX) {
      console.warn("BundleUtils loadBundleListOneByOne bundleNameList length == 0 ");
      return void (p1 && p1());
    }
    var _bgb = this;
    var _bgD = 0;
    var _bhc = 0;
    var _bhB = p0[_bhc];
    this.loadBundle(_bhB, function (p2) {
      if (p2) {
        console.error("BundleUtils loadBundleListOneByOne 加载bundle 失败 ", _bhB, p2);
      } else {
        _bhc++;
        if (++_bgD != _bbX) {
          _bgb.loadBundle(p0[_bhc], p1);
        } else {
          p1 && p1();
        }
      }
    });
  };
  _ctor.loadBundleInnerResByBundleNameSync = function (p0, p1, p2) {
    var _bst = this;
    return new Promise(function (p3) {
      var _btT = _bst;
      var _buC = _bst.getBundle(p0);
      var _bvG = function _0xe47807(p4, p5) {
        p3(p4 ? null : p5);
      };
      if (_buC) {
        _bst.loadBundleInnerRes(_buC, p1, p2, _bvG);
      } else {
        _bst.loadBundle(p0, function (p4, p5) {
          if (p4) {
            cc.error("BundleUtils loadBundleInnerResByBundleName 再次加载bundle失败 ", p4);
            return void p3(null);
          }
          cc.log("BundleUtils loadBundleInnerResByBundleName 加载包成功: ", p0);
          _btT.loadBundleInnerRes(p5, p1, p2, _bvG);
        });
      }
    });
  };
  _ctor.loadBundleInnerResByBundleName = function (p0, p1, p2, p3) {
    var _bLz = this;
    var _bMb = this.getBundle(p0);
    if (_bMb) {
      this.loadBundleInnerRes(_bMb, p1, p2, p3);
    } else {
      this.loadBundle(p0, function (p4, p5) {
        if (p4) {
          cc.error("BundleUtils loadBundleInnerResByBundleName 再次加载bundle失败 ", p4);
          return void _bLz.loadBundleInnerResByBundleName(p0, p1, p2, p3);
        }
        cc.log("BundleUtils loadBundleInnerResByBundleName 加载包成功: ", p0);
        _bLz.loadBundleInnerRes(p5, p1, p2, p3);
      });
    }
  };
  _ctor.loadBundleInnerRes = function (p0, p1, p2, p3, p4) {
    undefined === p4 && (p4 = null);
    if (null != p1) {
      p0.load(p1, p2, function (p5, p6) {
        p4 && p4(p5, p6);
      }, function (p5, p6) {
        if (p5) {
          cc.error("[loadBundleInnerRes]加载资源[" + p1 + "] 失败，重新加载...");
          cc.error("error =  ", p5);
          p3 && p3(p5, p6);
        } else {
          p3 && p3(p5, p6);
        }
      });
    } else {
      cc.error("BundleUtils loadBundleInnerRes url == null");
    }
  };
  _ctor.removeBundle = function (p0) {
    var _coM = this.getBundle(p0);
    if (_coM) {
      _coM.releaseAll();
      cc.assetManager.removeBundle(_coM);
    }
  };
  return _ctor;
}();
exports.BundleUtils = exp_BundleUtils;