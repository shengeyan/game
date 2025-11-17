Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BundleManager = undefined;
var $9UIConfig = require("UIConfig");
var $9Instance = require("Instance");
var $9ArrayUtils = require("ArrayUtils");
var exp_BundleManager = function () {
  function _ctor() {
    this._loadingList = [];
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.load = function (p0, p1, p2) {
    cc.resources.load(p0, p1, p2);
  };
  _ctor.prototype.isBundleLoading = function (p0) {
    for (var _oG = 0; _oG < this._loadingList.length; _oG++) {
      if (p0 == this._loadingList[_oG]) {
        return true;
      }
    }
    return false;
  };
  _ctor.prototype.addLoadingBundleName = function (p0) {
    this._loadingList.push(p0);
  };
  _ctor.prototype.removeLoadingBundleName = function (p0) {
    for (var _wp = 0; _wp < this._loadingList.length; _wp++) {
      p0 == this._loadingList[_wp] && $9ArrayUtils.ArrayUtils.remove(this._loadingList, _wp);
    }
  };
  _ctor.prototype.getBundle = function (p0) {
    return cc.assetManager.getBundle(p0);
  };
  _ctor.prototype.isBundleHadLoad = function (p0) {
    return !!this.getBundle(p0);
  };
  _ctor.prototype.loadBundle = function (p0, p1) {
    var _Gb = this;
    var _GD = this.getBundle(p0);
    if (_GD) {
      p1 && p1(null, _GD);
    } else if (null != p0 && "" != p0) {
      cc.assetManager.loadBundle(p0, function (p2, p3) {
        if (p2) {
          cc.error("BundleManager Load in package load - on _bundle_ fail = ", p0, p2);
          return void _Gb.loadBundle(p0, p1);
        }
        p1 && p1(p2, p3);
      });
    } else {
      cc.error("BundleManager Load in package nameOrUrl = null");
    }
  };
  _ctor.prototype.loadBundleByPromise = function (p0) {
    var _Uf = this;
    return new Promise(function (p1) {
      _Uf.loadBundle(p0, function (p2, p3) {
        p1({
          error: p2,
          bundle: p3
        });
      });
    });
  };
  _ctor.prototype.loadBundleInnerRes = function (p0, p1, p2, p3, p4) {
    if (cc.resources != p0) {
      p0.load(p1, p2, p4, function (p5, p6) {
        if (p5) {
          cc.error("[loadBundleInnerRes] load resources[" + p1 + "] fail，Reload...");
          cc.error("error = ", p5);
        }
        p3 && p3(p5, p6);
      });
    } else {
      cc.resources.load(p1, p2, p4, function (p5, p6) {
        if (p5) {
          cc.error("[loadBundleInnerRes]-res-load-on_resources[" + p1 + "] fail，Reload...");
          cc.error("error = ", p5);
        }
        p3 && p3(p5, p6);
      });
    }
  };
  _ctor.prototype.loadBundleInnerResByBundleName = function (p0, p1, p2, p3) {
    var _bsk = this;
    if (p0 != $9UIConfig.BundleName.Resources) {
      var _btT = this.getBundle(p0);
      if (_btT) {
        this.loadBundleInnerRes(_btT, p1, p2, p3);
      } else {
        this.loadBundle(p0, function (p4, p5) {
          if (p4) {
            cc.error("Load in package loadBundleInnerResByBundleName 再次load-on bundle fail ", p4);
            return void _bsk.loadBundleInnerResByBundleName(p0, p1, p2, p3);
          }
          cc.log("Load in package loadBundleInnerResByBundleName load - on 包 success: ", p0);
          _bsk.loadBundleInnerRes(p5, p1, p2, p3);
        });
      }
    } else {
      this.loadBundleInnerRes(cc.resources, p1, p2, p3);
    }
  };
  _ctor.prototype.loadBundleInnerDir = function (p0, p1, p2, p3, p4) {
    if (cc.resources != p0) {
      p0.loadDir(p1, p2, p4, function (p5, p6) {
        if (p5) {
          cc.error("[loadBundleInnerDir] load resources[+_0x346f92 + ] fail，Reload...");
          cc.error("error = ", p5);
        }
        p3 && p3(p5, p6);
      });
    } else {
      cc.resources.loadDir(p1, p2, p4, function (p5, p6) {
        if (p5) {
          cc.error("[loadBundleInnerDir]-res load resources[" + p1 + "]fail，Reload...");
          cc.error("error = ", p5);
        }
        p3 && p3(p5, p6);
      });
    }
  };
  _ctor.prototype.loadBundleInnerDirByName = function (p0, p1, p2, p3, p4) {
    var _ccH = this;
    if (p0 != $9UIConfig.BundleName.Resources) {
      this.loadBundle(p0, function (p5, p6) {
        if (p5) {
          cc.error("Load in package loadBundleInnerDirByName 再次load-on bundle fail ", p5);
          return void _ccH.loadBundleInnerDirByName(p0, p1, p2, p3);
        }
        cc.log("Load in package loadBundleInnerDirByName load - on 包 success: ", p0);
        _ccH.loadBundleInnerDir(p6, p1, p2, p3);
      });
    } else {
      this.loadBundleInnerDir(cc.resources, p1, p2, p3, p4);
    }
  };
  _ctor.prototype.preloadBundleInnerRes = function (p0, p1, p2, p3) {
    if (null != p1) {
      p0.preload(p1, p2, function (p4, p5) {
        if (p4) {
          cc.log("Load in package 预load-on 包内 resources fail", p1, p0, p4);
        } else {
          cc.log("Load in package 预load - on 保内 resources success", p1);
          p3 && p3(p4, p5);
        }
      });
    } else {
      cc.error("Load in package url == null");
    }
  };
  _ctor.prototype.preloadBundleInnerResByBundleName = function (p0, p1, p2, p3) {
    var _cEh = this;
    if (p0 != $9UIConfig.BundleName.Resources) {
      var _cFQ = this.getBundle(p0);
      if (_cFQ) {
        this.preloadBundleInnerRes(_cFQ, p1, p2, p3);
      } else {
        this.loadBundle(p0, function (p4, p5) {
          if (p4) {
            cc.error("Load in package preloadBundleInnerResByBundleName 再次load-on bundle fail ", p4);
            return void _cEh.preloadBundleInnerResByBundleName(p0, p1, p2, p3);
          }
          cc.log("Load in package preloadBundleInnerResByBundleName load-on 包 success:", p0);
          _cEh.preloadBundleInnerRes(p5, p1, p2, p3);
        });
      }
    } else {
      this.preloadBundleInnerRes(cc.resources, p1, p2, p3);
    }
  };
  _ctor.prototype.preloadBundleInnerSceneByName = function (p0, p1, p2) {
    if (p0 != $9UIConfig.BundleName.Resources) {
      this.loadBundle(p0, function (p3, p4) {
        if (p3) {
          cc.error("Load in package preloadBundleInnerSceneByName load - on bundle fail, ", p3);
        } else {
          p4.preloadScene(p1, function (p5) {
            if (p5) {
              cc.error("Load in package 预load - on scene fail: ", p5);
            } else {
              cc.log("Load in package 预load - on scene success: ", p5);
            }
            p2 && p2(p5);
          });
        }
      });
    } else {
      cc.error("'BundleManager 未兼容");
    }
  };
  _ctor.prototype.loadBundleScene = function (p0, p1, p2) {
    this.loadBundle(p0, function (p3, p4) {
      if (p3) {
        cc.error("BundleManager Failed to load package: ", p0);
        return void (p2 && p2(p3, null));
      }
      cc.log("BundleManager begin to load scene name:", p1, ",bundleName:", p0);
      p4.loadScene(p1, function (p5, p6) {
        if (p5) {
          cc.error("BundleManager Failed to load scenario: ", p1, p5);
          return void (p2 && p2(p5, null));
        }
        p2 && p2(p5, p6);
      });
    });
  };
  _ctor.prototype.preloadBundleScene = function (p0, p1, p2) {
    undefined === p2 && (p2 = null);
    this.loadBundle(p0, function (p3, p4) {
      if (p3) {
        cc.error("BundleManager Failed to load package:", p0);
        return void (p2 && p2(p3));
      }
      cc.log("BundleManager begin to load scene name: ", p1, ", bundleName: ", p0);
      p4.preloadScene(p1);
      p2 && p2(null);
    });
  };
  return _ctor;
}();
exports.BundleManager = exp_BundleManager;