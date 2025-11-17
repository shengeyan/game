var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CCUtils = exports.LoadProgress = undefined;
var exp_LoadProgress = function _0x5d86b0() {};
exports.LoadProgress = exp_LoadProgress;
var exp_CCUtils = function () {
  function _ctor() {}
  _ctor.callInNextTick = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function () {
        return [2, new Promise(function (p0) {
          setTimeout(function () {
            p0(true);
          }, 0);
        })];
      });
    });
  };
  _ctor.delay = function (p0) {
    return new Promise(function (p1) {
      return setTimeout(p1, 1e3 * p0);
    });
  };
  _ctor.runRepeatTweenSync = function (p0, p1) {
    var _bXo = [];
    for (var _bXT = 2; _bXT < arguments.length; _bXT++) {
      _bXo[_bXT - 2] = arguments[_bXT];
    }
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function () {
        return [2, new Promise(function (p2) {
          var _cdO = cc.tween(p0);
          var _ceL = 0;
          for (var _cfv = _bXo; _ceL < _cfv.length; _ceL++) {
            var _chd = _cfv[_ceL];
            _cdO = _cdO.then(_chd);
          }
          if (p1 < 0) {
            cc.tween(p0).repeatForever(_cdO).start();
          } else {
            cc.tween(p0).repeat(p1, _cdO).call(function () {
              p2(true);
            }).start();
          }
        })];
      });
    });
  };
  _ctor.runTweenSync = function (p0) {
    var _cqt = [];
    for (var _cqY = 1; _cqY < arguments.length; _cqY++) {
      _cqt[_cqY - 1] = arguments[_cqY];
    }
    return cc__awaiter(this, undefined, Promise, function () {
      return cc__generator(this, function () {
        return [2, new Promise(function (p1) {
          var _cwR = cc.tween(p0);
          var _cxO = 0;
          for (var _cyy = _cqt; _cxO < _cyy.length; _cxO++) {
            var _cAg = _cyy[_cxO];
            _cwR = _cwR.then(_cAg);
          }
          _cwR.call(function () {
            p1();
          }).start();
        })];
      });
    });
  };
  _ctor.prototype.stopTween = function (p0) {
    cc.Tween.stopAllByTarget(p0);
  };
  _ctor.prototype.stopTweenByTag = function (p0) {
    cc.Tween.stopAllByTag(p0);
  };
  _ctor.runActionSync = function (p0) {
    var _cKg = [];
    for (var _cKL = 1; _cKL < arguments.length; _cKL++) {
      _cKg[_cKL - 1] = arguments[_cKL];
    }
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function () {
        if (!_cKg || _cKg.length <= 0) {
          return [2];
        } else {
          return [2, new Promise(function (p1) {
            _cKg.push(cc.callFunc(function () {
              p1(true);
            }));
            p0.runAction(cc.sequence(_cKg));
          })];
        }
      });
    });
  };
  _ctor.runAnimSync = function (p0, p1) {
    return cc__awaiter(this, undefined, undefined, function () {
      var _cZj;
      var _cZG;
      var _dad;
      var _daA;
      return cc__generator(this, function (p2) {
        switch (p2.label) {
          case 0:
            if (!(_cZj = p0.getComponent(cc.Animation))) {
              return [2];
            }
            _cZG = null;
            if (p1) {
              _dad = _cZj.getClips();
              if ("number" == typeof p1) {
                _cZG = _dad[p1];
              } else if ("string" == typeof p1) {
                for (_daA = 0; _daA < _dad.length; _daA++) {
                  if (_dad[_daA].name === p1) {
                    _cZG = _dad[_daA];
                    break;
                  }
                }
              }
            } else {
              _cZG = _cZj.defaultClip;
            }
            if (_cZG) {
              return [4, _ctor.sleepSync(_cZG.duration)];
            } else {
              return [2];
            }
          case 1:
            p2.sent();
            return [2];
        }
      });
    });
  };
  _ctor.loadResThrowErrorSync = function () {
    return null;
  };
  _ctor.loadRes = function (p0, p1, p2) {
    var _dAr = this;
    if (this._loadingMap[p0]) {
      this._loadingMap[p0].push(p2);
    } else {
      this._loadingMap[p0] = [p2];
      this.loadResSync(p0, p1).then(function (p3) {
        var _dFy = 0;
        for (var _dGg = _dAr._loadingMap[p0]; _dFy < _dGg.length; _dFy++) {
          (0, _dGg[_dFy])(p3);
        }
        _dAr._loadingMap[p0] = null;
        delete _dAr._loadingMap[p0];
      });
    }
  };
  _ctor.loadResSync = function (p0, p1, p2) {
    var _dNh = this;
    return new Promise(function (p3) {
      p2 || (p2 = _dNh._onProgress);
      cc.resources.load(p0, p1, p2, function (p4, p5) {
        if (p4) {
          cc.error(p0 + " [资源加载] 错误 " + p4);
          p3(null);
        } else {
          p3(p5);
        }
      });
    });
  };
  _ctor.loadResDirSync = function (p0, p1, p2) {
    var _dXb = this;
    return new Promise(function (p3) {
      p2 || (p2 = _dXb._onProgress);
      cc.resources.loadDir(p0, p1, p2, function (p4, p5) {
        if (p4) {
          cc.error(p0 + " [资源加载] 错误 " + p4);
          p3(null);
        } else {
          p3(p5);
        }
      });
    });
  };
  _ctor._onProgress = function (p0, p1, p2) {
    _ctor.loadProgress.completedCount = p0;
    _ctor.loadProgress.totalCount = p1;
    _ctor.loadProgress.item = p2;
    _ctor.loadProgress.cb && _ctor.loadProgress.cb(p0, p1, p2);
  };
  _ctor.findChildInNode = function (p0, p1) {
    if (p1.name == p0) {
      return p1;
    }
    for (var _eoK = 0; _eoK < p1.childrenCount; _eoK++) {
      var _eql = this.findChildInNode(p0, p1.children[_eoK]);
      if (_eql) {
        return _eql;
      }
    }
    return null;
  };
  _ctor.getComponentName = function (p0) {
    var _euQ = p0.name.match(/<.*>$/);
    if (_euQ && _euQ.length > 0) {
      return _euQ[0].slice(1, -1);
    } else {
      return p0.name;
    }
  };
  _ctor.loadBundleSync = function (p0, p1) {
    return new Promise(function (p2) {
      cc.assetManager.loadBundle(p0, p1, function (p3, p4) {
        if (p3) {
          p2(p4);
        } else {
          cc.error("加载bundle失败, url: " + p0 + ", err:" + p3);
          p2(null);
        }
      });
    });
  };
  _ctor.loadAssetFromBundleSync = function (p0, p1) {
    var _eIx = cc.assetManager.getBundle(p0);
    if (_eIx) {
      return new Promise(function (p2) {
        _eIx.load(p1, function (p3, p4) {
          if (p3) {
            cc.error("加载bundle中的资源失败, 未找到asset, url:" + p1 + ", err:" + p3);
            p2(null);
          } else {
            p2(p4);
          }
        });
      });
    } else {
      return cc.error("加载bundle中的资源失败, 未找到bundle, bundleUrl:" + p0), null;
    }
  };
  _ctor.loadAssetSync = function (p0) {
    var _eUt = this;
    return new Promise(function (p1) {
      cc.resources.load(p0, function (p2, p3) {
        if (p2) {
          _eUt.addRef(p3);
          p1(p3);
        } else {
          cc.error("加载asset失败, url:" + p0 + ", err: " + p2);
          p1(null);
        }
      });
    });
  };
  _ctor.releaseAsset = function (p0) {
    this.decRes(p0);
  };
  _ctor.addRef = function (p0) {
    if (p0 instanceof Array) {
      var _ffN = 0;
      for (var _fgt = p0; _ffN < _fgt.length; _ffN++) {
        _fgt[_ffN].addRef();
      }
    } else {
      p0.addRef();
    }
  };
  _ctor.decRes = function (p0) {
    if (p0 instanceof Array) {
      var _flI = 0;
      for (var _fmo = p0; _flI < _fmo.length; _flI++) {
        _fmo[_flI].decRef();
      }
    } else {
      p0.decRef();
    }
  };
  _ctor.captureScreen = function (p0, p1) {
    var _frf = new cc.RenderTexture();
    var _frZ = p0.targetTexture;
    var _fsU = cc.rect(0, 0, cc.visibleRect.width, cc.visibleRect.height);
    p1 && (_fsU = p1 instanceof cc.Node ? p1.getBoundingBoxToWorld() : p1);
    _frf.initWithSize(cc.visibleRect.width, cc.visibleRect.height, cc.game._renderContext.STENCIL_INDEX8);
    p0.targetTexture = _frf;
    p0.render();
    p0.targetTexture = _frZ;
    var _fAX = new ArrayBuffer(_fsU.width * _fsU.height * 4);
    var _fCy = new Uint8Array(_fAX);
    _frf.readPixels(_fCy, _fsU.x, _fsU.y, _fsU.width, _fsU.height);
    return _fCy;
  };
  _ctor.getPolygon = function (p0, p1) {
    undefined === p1 && (p1 = null);
    var _fIg = -p0.width * p0.anchorX;
    var _fJo = p0.width * (1 - p0.anchorX);
    var _fKB = p0.height * (1 - p0.anchorY);
    var _fLP = -p0.height * p0.anchorY;
    var _fMY = [];
    if (p1) {
      _fMY.push(p1.convertToNodeSpaceAR(p0.convertToWorldSpaceAR(cc.v2(_fIg, _fKB))));
      _fMY.push(p1.convertToNodeSpaceAR(p0.convertToWorldSpaceAR(cc.v2(_fJo, _fKB))));
      _fMY.push(p1.convertToNodeSpaceAR(p0.convertToWorldSpaceAR(cc.v2(_fJo, _fLP))));
      _fMY.push(p1.convertToNodeSpaceAR(p0.convertToWorldSpaceAR(cc.v2(_fIg, _fLP))));
    } else {
      _fMY.push(p0.convertToWorldSpaceAR(cc.v2(_fIg, _fKB)));
      _fMY.push(p0.convertToWorldSpaceAR(cc.v2(_fJo, _fKB)));
      _fMY.push(p0.convertToWorldSpaceAR(cc.v2(_fJo, _fLP)));
      _fMY.push(p0.convertToWorldSpaceAR(cc.v2(_fIg, _fLP)));
    }
    return _fMY;
  };
  _ctor.convertNodePos = function (p0, p1) {
    return p1.convertToNodeSpaceAR(p0.convertToWorldSpaceAR(cc.Vec2.ZERO));
  };
  _ctor.loadAndGetRes = function (p0, p1) {
    return cc__awaiter(this, undefined, Promise, function () {
      return cc__generator(this, function () {
        return [2, new Promise(function (p2) {
          _ctor.loadResSync(p0, p1).then(function (p3) {
            p2(p3);
          });
        })];
      });
    });
  };
  _ctor.loadProgress = new exp_LoadProgress();
  _ctor.sleepSync = function (p0) {
    return new Promise(function (p1) {
      cc.Canvas.instance.scheduleOnce(function () {
        p1(true);
      }, p0);
    });
  };
  _ctor._loadingMap = {};
  return _ctor;
}();
exports.CCUtils = exp_CCUtils;