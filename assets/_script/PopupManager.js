var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PopupManager = exports.PopupShowResult = exports.PopupShowType = undefined;
var _0x203946;
var _0x3da4a2;
var $9GameData = require("GameData");
var $9BasePopup = require("BasePopup");
var $9ShieldingLayer = require("ShieldingLayer");
var $9Instance = require("Instance");
var $9BundleManager = require("BundleManager");
(function (p0) {
  p0[p0.Once = 1] = "Once";
  p0[p0.Normal = 2] = "Normal";
  p0[p0.Frequent = 3] = "Frequent";
})(_0x203946 = exports.PopupShowType || (exports.PopupShowType = {}));
(function (p0) {
  p0[p0.Showing = 0] = "Showing";
  p0[p0.Done = 1] = "Done";
  p0[p0.Fail = 2] = "Fail";
  p0[p0.Wait = 3] = "Wait";
  p0[p0.Dirty = 4] = "Dirty";
})(_0x3da4a2 = exports.PopupShowResult || (exports.PopupShowResult = {}));
var exp_PopupManager = function () {
  function _ctor() {
    this._prefabMap = new Map();
    this._nodeMap = new Map();
    this._queue = [];
    this._current = null;
    this._lockedForNext = false;
    this._interval = .05;
    this.noStopPopup = ["ClickPopup"];
    this.loadStartCallback = function () {
      $9ShieldingLayer.ShieldingLayer.show();
    };
    this.loadFinishCallback = function () {
      $9ShieldingLayer.ShieldingLayer.hide();
    };
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype._isExistPopup = function (p0) {
    var _cmZ = p0.info.path;
    var _cnQ = false;
    if (p0.isOnly) {
      this._current && (_cnQ = this._current.popupParams.info.path == _cmZ);
      if (_cnQ) {
        cc.log("PopupManager 已经存在此弹窗");
        return true;
      }
      for (var _csL = 0; _csL < this._queue.length; _csL++) {
        if (_cnQ = this._queue[_csL].popupParams.info.path == _cmZ) {
          cc.log("PopupManager 已经存在此弹窗");
          return true;
        }
      }
    }
    return false;
  };
  _ctor.prototype._clearCurrentOfQueue = function () {
    this._queue.length > 0 && this._queue.splice(0, this._queue.length);
    this._lockedForNext = false;
    this._current = null;
  };
  _ctor.prototype._clearCurrentAndQueue = function () {
    var _cDs = this;
    var _cDU = function _0x2804fa(p0) {
      var _cEY = _cDs._current.popupParams;
      _cDs._recycle(_cEY.info.path, p0, _cEY.mode);
    };
    this._current && _cDU(this._current.node);
    if (this._queue.length > 0) {
      this._queue.forEach(function (p0) {
        p0 && _cDU(p0.node);
      });
      this._queue.splice(0, this._queue.length);
    }
    this._lockedForNext = false;
    this._current = null;
  };
  _ctor.prototype._parseParams = function (p0) {
    if (null == p0) {
      return cc.error("此参数不能为空"), null;
    } else {
      return null == p0.container && (p0.container = cc.Canvas.instance.node), null == p0.mode && (p0.mode = _0x203946.Normal), null == p0.priority && (p0.priority = false), null == p0.isOnly && (p0.isOnly = true), p0;
    }
  };
  _ctor.prototype.initEvent = function () {
    var _cXv = this;
    cc.director.on(cc.Director.EVENT_BEFORE_SCENE_LAUNCH, function () {
      cc.log("Switch scenes and clear pop - up queue");
      _cXv._clearCurrentAndQueue();
    });
  };
  _ctor.prototype.show = function (p0, p1) {
    return cc__awaiter(this, undefined, undefined, function () {
      var _dej;
      var _deG = this;
      return cc__generator(this, function () {
        _dej = this;
        return [2, new Promise(function (p2) {
          return cc__awaiter(_deG, undefined, undefined, function () {
            var _djn;
            var _djQ;
            var _dkt;
            var _dkW;
            var _dlz;
            return cc__generator(this, function (p3) {
              switch (p3.label) {
                case 0:
                  p0 = _dej._parseParams(p0);
                  _djn = p0.info;
                  _djQ = _djn.path;
                  cc.log("PopupManager 显示界面", _djn.name);
                  if (_dej._current && !cc.isValid(_dej._current.popupParams.container)) {
                    cc.warn("异常：可能存在弹窗在等待的过程中，切换了场景，清除之前所有队刿");
                    _dej._clearCurrentOfQueue();
                  }
                  if (_dej._isExistPopup(p0)) {
                    return cc.warn("存在重复展示: ", _djQ), [2, p2(_0x3da4a2.Showing)];
                  } else {
                    if (_dej._current || _dej._lockedForNext) {
                      return _dej._pushQueue(p0, p1), [2, p2(_0x3da4a2.Wait)];
                    } else {
                      return _dej._current = {
                        popupParams: p0,
                        options: p1
                      }, _dkt = _dej._getNodeFromCache(_djQ), cc.isValid(_dkt) ? [3, 2] : (_dej.loadStartCallback && _dej.loadStartCallback(), [4, _dej._loadPrefab(_djn)]);
                    }
                  }
                case 1:
                  _dkW = p3.sent();
                  _dej.loadFinishCallback && _dej.loadFinishCallback();
                  if (!cc.isValid(_dkW)) {
                    cc.warn("PopupManager, 弹窗加载失败", _djQ);
                    _dej._current = null;
                    return [2, p2(_0x3da4a2.Fail)];
                  }
                  _dkt = cc.instantiate(_dkW);
                  p3.label = 2;
                case 2:
                  _dej._current.node = _dkt;
                  _dkt.setParent(p0.container || cc.Canvas.instance.node);
                  _dkt.zIndex = null == _djn.zIndex ? cc.macro.MAX_ZINDEX : _djn.zIndex;
                  if (_dlz = _dkt.getComponent($9BasePopup.BasePopup)) {
                    _dej._current.popupCom = _dlz;
                    _dlz.setFinishCallback(function () {
                      _dej._recycle(_djQ, _dkt, p0.mode);
                      cc.Canvas.instance.scheduleOnce(function () {
                        _dej._lockedForNext = _dej._queue.length > 0;
                        _dej._current = null;
                        p2(_0x3da4a2.Done);
                        _dej._nextPopup();
                      }, _dej._interval);
                    });
                    _dlz.recordViewParams(p0);
                    _dlz.setOnloadFinishCallback(function () {
                      _dlz.show(p1, p0.animTime);
                    });
                  } else {
                    cc.log("PopupManager  没有弹窗组件则直接打开节点");
                    _dkt.active = true;
                    p2(_0x3da4a2.Dirty);
                  }
                  return [2];
              }
            });
          });
        })];
      });
    });
  };
  _ctor.prototype.showAtOnce = function (p0, p1) {
    return cc__awaiter(this, undefined, undefined, function () {
      var _eCL;
      var _eDi;
      var _eDF = this;
      return cc__generator(this, function () {
        _eCL = this;
        cc.log("PopupManager showAtOnce 准备打开", p0, p1);
        _eDi = p0.info.name;
        this.noStopPopup.indexOf(_eDi) < 0 && $9GameData.GameData.pushIsPopupStopTime(_eDi);
        return [2, new Promise(function (p2) {
          return cc__awaiter(_eDF, undefined, undefined, function () {
            var _eMx;
            var _eNa;
            var _eND;
            var _eOg;
            var _eOJ;
            return cc__generator(this, function (p3) {
              switch (p3.label) {
                case 0:
                  cc.log("PopupManager showAtOnce ", p0, p1);
                  p0 = _eCL._parseParams(p0);
                  _eMx = p0.info;
                  _eNa = _eMx.path;
                  _eND = _eCL._getNodeFromCache(_eNa);
                  if (cc.isValid(_eND)) {
                    return [3, 2];
                  } else {
                    return _eCL.loadStartCallback && _eCL.loadStartCallback(), [4, _eCL._loadPrefab(_eMx)];
                  }
                case 1:
                  _eOg = p3.sent();
                  if (!cc.isValid(_eOg)) {
                    cc.warn("PopupManager, 弹窗加载失败", _eNa);
                    _eCL._current = null;
                    p2(_0x3da4a2.Fail);
                    _eCL.loadFinishCallback && _eCL.loadFinishCallback();
                    _eCL.noStopPopup.indexOf(_eDi) < 0 && $9GameData.GameData.shiftPopupStopTime(_eDi);
                    return [2];
                  }
                  _eND = cc.instantiate(_eOg);
                  p3.label = 2;
                case 2:
                  _eND.setParent(p0.container || cc.Canvas.instance.node);
                  _eND.zIndex = null == _eMx.zIndex ? cc.macro.MAX_ZINDEX : _eMx.zIndex;
                  if (_eOJ = _eND.getComponent($9BasePopup.BasePopup)) {
                    _eOJ.setFinishCallback(function () {
                      _eCL._recycle(_eNa, _eND, p0.mode);
                      p2(_0x3da4a2.Done);
                    });
                    _eOJ.recordViewParams(p0);
                    _eOJ.show(p1, p0.animTime);
                  } else {
                    cc.log("PopupManager showAtOnce 没有弹窗组件则直接打开节点");
                    _eND.active = true;
                    p2(_0x3da4a2.Dirty);
                  }
                  _eCL.loadFinishCallback && _eCL.loadFinishCallback();
                  p0.catAudio;
                  return [2];
              }
            });
          });
        })];
      });
    });
  };
  _ctor.prototype.hideCurrent = function () {
    if (this._current.popupCom) {
      this._current.popupCom.hide(this._current.popupParams.animTime);
    } else if (this._current.node) {
      this._current.node.destroy(), this._release(this._current.popupParams.info.path), this._current = null;
    }
  };
  _ctor.prototype._getNodeFromCache = function (p0) {
    if (this._nodeMap.has(p0)) {
      var _fTt = this._nodeMap.get(p0);
      if (cc.isValid(_fTt)) {
        return _fTt;
      }
      this._nodeMap["delete"](p0);
    }
    if (this._prefabMap.has(p0)) {
      var _fXK = this._prefabMap.get(p0);
      if (cc.isValid(_fXK)) {
        return cc.instantiate(_fXK);
      }
      this._prefabMap["delete"](p0);
    }
    return null;
  };
  _ctor.prototype._nextPopup = function () {
    if (!this._current && 0 !== this._queue.length) {
      var _geg = this._queue.shift();
      this._lockedForNext = false;
      this.show(_geg.popupParams, _geg.options);
    }
  };
  _ctor.prototype._pushQueue = function (p0, p1) {
    p0 = this._parseParams(p0);
    if (this._isExistPopup(p0) || this._current || this._lockedForNext) {
      if (p0.priority) {
        this._queue.unshift({
          popupParams: p0,
          options: p1
        });
      } else {
        this._queue.push({
          popupParams: p0,
          options: p1
        });
      }
    } else {
      this.show(p0, p1);
    }
  };
  _ctor.prototype._recycle = function (p0, p1, p2) {
    switch (p2) {
      case _0x203946.Once:
        cc.isValid(p1) && p1.destroy();
        this._nodeMap.has(p0) && this._nodeMap["delete"](p0);
        this._release(p0);
        break;
      case _0x203946.Normal:
        cc.isValid(p1) && p1.destroy();
        this._nodeMap.has(p0) && this._nodeMap["delete"](p0);
        break;
      case _0x203946.Frequent:
        cc.isValid(p1) && p1.removeFromParent(false);
        this._nodeMap.has(p0) || this._nodeMap.set(p0, p1);
    }
  };
  _ctor.prototype._loadPrefab = function (p0) {
    return cc__awaiter(this, undefined, Promise, function () {
      var _gHR;
      var _gIo;
      return cc__generator(this, function () {
        _gHR = this;
        _gIo = p0.path;
        return [2, new Promise(function (p1) {
          $9BundleManager.BundleManager.getInstance().loadBundleInnerResByBundleName(p0.bundleName, _gIo, cc.Prefab, function (p2, p3) {
            if (p2) {
              p1(null);
            } else {
              _gHR._prefabMap.set(_gIo, p3);
              p1(p3);
            }
          });
        })];
      });
    });
  };
  _ctor.prototype._release = function (p0) {
    var _gVi = this._nodeMap.get(p0);
    var _gWi = this._prefabMap.get(p0);
    if (_gVi) {
      this._nodeMap["delete"](p0);
      cc.isValid(_gVi) && _gVi.destroy();
      _gVi = null;
    }
    if (_gWi) {
      this._prefabMap["delete"](p0);
      _gWi = null;
    }
  };
  Object.defineProperty(_ctor.prototype, "prefabMap", {
    get() {
      return this._prefabMap;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "nodeMap", {
    get() {
      return this._nodeMap;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "queue", {
    get() {
      return this._queue;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "current", {
    get() {
      return this._current;
    },
    enumerable: false,
    configurable: true
  });
  return _ctor;
}();
exports.PopupManager = exp_PopupManager;