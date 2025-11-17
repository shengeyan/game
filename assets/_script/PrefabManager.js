Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PrefabManager = undefined;
var $9Instance = require("Instance");
var $9ArrayUtils = require("ArrayUtils");
var $9BundleManager = require("BundleManager");
var exp_PrefabManager = function () {
  function _ctor() {
    this._showingList = [];
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.getShowingInfoByPrefabInfo = function (p0) {
    var _lR = null;
    for (var _my = 0; _my < this._showingList.length; _my++) {
      _lR = this._showingList[_my];
      if (p0.name == _lR.param.prefabInfo.name) {
        return _lR;
      }
    }
    return null;
  };
  _ctor.prototype.isShowingByPrefabInfo = function (p0) {
    var _sW = this.getShowingInfoByPrefabInfo(p0);
    return !!_sW && !!cc.isValid(_sW.node);
  };
  _ctor.prototype.show = function (p0) {
    var _wz = this;
    var _xb = p0.prefabInfo;
    if (!p0.repeat) {
      if (this.isShowingByPrefabInfo(_xb)) {
        return void cc.log("PrefabManager 不能重复 显示预制使: ", _xb.name);
      }
      this.removePrefabInfo(_xb);
    }
    $9BundleManager.BundleManager.getInstance().loadBundleInnerResByBundleName(_xb.bundleName, _xb.path, cc.Prefab, function (p1, p2) {
      if (p1) {
        cc.error("PrefabManager 加载预制体失败:", JSON.stringify(_xb), p1);
      } else {
        try {
          var _HZ = cc.instantiate(p2);
          var _Jc = p0.offset;
          _HZ.parent = p0.parent;
          p0.zIndex && (_HZ.zIndex = p0.zIndex);
          if (_Jc) {
            _HZ.x += _Jc.x;
            _HZ.y += _Jc.y;
          }
          var _OJ = _HZ.getComponent(_xb.name) || _HZ.getComponent(_xb.name.split("_")[0]);
          if (null == _OJ) {
            return void cc.error("PrefabManager 找不到对应名字的预制体 ", _xb.name);
          }
          p0.args = p0.args || [];
          _OJ.initialize.apply(_OJ, p0.args);
          _wz._showingList.push({
            node: _HZ,
            param: p0
          });
        } catch (_0x170754) {
          cc.error("PrefabManager 加载报错 param = ", p0);
          cc.error("PrefabManager error = ", _0x170754);
        }
      }
    });
  };
  _ctor.prototype.removePrefabInfo = function (p0) {
    for (var _bdj = 0; _bdj < this._showingList.length; _bdj++) {
      if (p0.name == this._showingList[_bdj].param.prefabInfo.name) {
        return void $9ArrayUtils.ArrayUtils.remove(this._showingList, _bdj);
      }
    }
  };
  _ctor.prototype.destroy = function (p0) {
    var _bjw = null;
    for (var _bkd = 0; _bkd < this._showingList.length; _bkd++) {
      _bjw = this._showingList[_bkd];
      if (p0.name == _bjw.param.prefabInfo.name) {
        _bjw.node.destroy();
        return void $9ArrayUtils.ArrayUtils.remove(this._showingList, _bkd);
      }
    }
  };
  _ctor.prototype.hide = function (p0) {
    for (var _brH = 0; _brH < this._showingList.length; _brH++) {
      if (this._showingList[_brH].node == p0) {
        p0.destroy();
        return void $9ArrayUtils.ArrayUtils.remove(this._showingList, _brH);
      }
    }
  };
  _ctor.prototype.handlerGameEnterAfter = function () {
    this._showingList = [];
  };
  _ctor.prototype.handlerEnterBeginScene = function () {
    this._showingList = [];
  };
  _ctor.prototype.handlerEnterChapterSelectScene = function () {
    this._showingList = [];
  };
  return _ctor;
}();
exports.PrefabManager = exp_PrefabManager;