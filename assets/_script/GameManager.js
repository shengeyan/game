var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameManager = undefined;
var $9SysEvent = require("SysEvent");
var $9PopupManager = require("PopupManager");
var $9PlatformManager = require("PlatformManager");
var $9BundleUtils = require("BundleUtils");
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9TimeUtils = require("TimeUtils");
var $9UIConfig = require("UIConfig");
var $9Constant = require("Constant");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var exp_GameManager = function () {
  function _ctor() {
    this.cupPrefab = null;
    this.pocketPrefab = null;
    this.shadowPrefab = null;
    this.fingerPrefab = null;
    this.addBottlePrefab = null;
    this.shufflePrefab = null;
    this.shuffleTipPrefab = null;
    this.collectionPrefab = null;
    this.spinePocketPrefab = null;
    this.spineUnlockBottlePrefab = null;
    this.spineWhtPrefab = null;
    this.cupNodePool = new cc.NodePool();
    this.shadowNodePool = new cc.NodePool();
    this.collectionNodePool = new cc.NodePool();
    this.addBottleNodePool = new cc.NodePool();
    this.spinePocketNodePool = new cc.NodePool();
    this.spineUnlockBottleNodePool = new cc.NodePool();
    this.spineWhtNodePool = new cc.NodePool();
    this._currentLevelProgress = 0;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  Object.defineProperty(_ctor.prototype, "currentLevelProgress", {
    get() {
      return this._currentLevelProgress;
    },
    set(p0) {
      this._currentLevelProgress = p0;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.mapCupData = function (p0) {
    if (!p0 || p0.length <= 0) {
      return null;
    }
    var _cuO = [];
    for (var _cvt = 0; _cvt < p0.length; _cvt++) {
      var _cwN = p0[_cvt];
      var _cxH = {
        id: _cvt,
        position: _cwN[0],
        colors: _cwN[1],
        whNums: _cwN[2],
        isVideo: _cwN[3],
        isLock: _cwN[4],
        lockColor: _cwN[5],
        lockNums: _cwN[6]
      };
      _cuO.push(_cxH);
    }
    return _cuO;
  };
  _ctor.prototype.setGameNextLevel = function () {
    $9GameUser.GameUser.getInstance().currentLevel += 1;
    this.reportGameRank();
    $9GameUser.GameUser.sendData();
  };
  _ctor.prototype.init = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _cKw;
      var _cKT;
      var _cLq;
      var _cLN;
      var _cMk;
      var _cMH;
      var _cNe;
      var _cNB;
      var _cNY;
      var _cOv;
      var _cOS;
      return cc__generator(this, function (p0) {
        switch (p0.label) {
          case 0:
            _cKw = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Cup", cc.Prefab)];
          case 1:
            _cKw.cupPrefab = p0.sent();
            _cKT = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Pocket", cc.Prefab)];
          case 2:
            _cKT.pocketPrefab = p0.sent();
            _cLq = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Shadow", cc.Prefab)];
          case 3:
            _cLq.shadowPrefab = p0.sent();
            _cLN = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Finger", cc.Prefab)];
          case 4:
            _cLN.fingerPrefab = p0.sent();
            _cMk = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_AddBottle", cc.Prefab)];
          case 5:
            _cMk.addBottlePrefab = p0.sent();
            _cMH = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_Shuffle", cc.Prefab)];
          case 6:
            _cMH.shufflePrefab = p0.sent();
            _cNe = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/ShuffleTip", cc.Prefab)];
          case 7:
            _cNe.shuffleTipPrefab = p0.sent();
            _cNB = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_Collection", cc.Prefab)];
          case 8:
            _cNB.collectionPrefab = p0.sent();
            _cNY = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_Pocket", cc.Prefab)];
          case 9:
            _cNY.spinePocketPrefab = p0.sent();
            _cOv = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_UnlockBottle", cc.Prefab)];
          case 10:
            _cOv.spineUnlockBottlePrefab = p0.sent();
            _cOS = this;
            return [4, $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync("GameScene", "Prefab/Spine_Wht", cc.Prefab)];
          case 11:
            _cOS.spineWhtPrefab = p0.sent();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.getCupNode = function () {
    var _dSH = this.cupNodePool.get() || cc.instantiate(this.cupPrefab);
    _dSH.opacity = 255;
    return _dSH;
  };
  _ctor.prototype.destroyCupNode = function (p0) {
    p0.zIndex = 0;
    this.cupNodePool.put(p0);
  };
  _ctor.prototype.getShadowNode = function () {
    var _dZd = this.shadowNodePool.get() || cc.instantiate(this.shadowPrefab);
    _dZd.opacity = 255;
    return _dZd;
  };
  _ctor.prototype.destroyShadowNode = function (p0) {
    this.shadowNodePool.put(p0);
  };
  _ctor.prototype.getFingerPrefab = function () {
    return this.fingerPrefab;
  };
  _ctor.prototype.getCollectionNode = function () {
    return this.collectionNodePool.get() || cc.instantiate(this.collectionPrefab);
  };
  _ctor.prototype.destroyCollectionNode = function (p0) {
    this.collectionNodePool.put(p0);
  };
  _ctor.prototype.getAddBottleNode = function () {
    return this.addBottleNodePool.get() || cc.instantiate(this.addBottlePrefab);
  };
  _ctor.prototype.destroyAddBottleNode = function (p0) {
    this.addBottleNodePool.put(p0);
  };
  _ctor.prototype.getShufflePrefab = function () {
    return this.shufflePrefab;
  };
  _ctor.prototype.getShuffleTipPrefab = function () {
    return this.shuffleTipPrefab;
  };
  _ctor.prototype.getSpinePocketNode = function () {
    return this.spinePocketNodePool.get() || cc.instantiate(this.spinePocketPrefab);
  };
  _ctor.prototype.destroySpinePocketNode = function (p0) {
    this.spinePocketNodePool.put(p0);
  };
  _ctor.prototype.getSpineUnlockBottleNode = function () {
    return this.spineUnlockBottleNodePool.get() || cc.instantiate(this.spineUnlockBottlePrefab);
  };
  _ctor.prototype.destroySpineUnlockBottleNode = function (p0) {
    this.spineUnlockBottleNodePool.put(p0);
  };
  _ctor.prototype.getSpineWhtNode = function () {
    return this.spineWhtNodePool.get() || cc.instantiate(this.spineWhtPrefab);
  };
  _ctor.prototype.destroySpineWhtNode = function (p0) {
    this.spineWhtNodePool.put(p0);
  };
  _ctor.prototype.getGameNameLabel = function () {
    return "第" + $9GameUser.GameUser.getInstance().currentLevel.toString() + "关";
  };
  _ctor.prototype.getGameLevelLabel = function () {
    return $9GameUser.GameUser.getInstance().currentLevel.toString();
  };
  _ctor.prototype.reportRewardedAdVideo = function (p0) {
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_SHOW_REWARDED, {
      scene: $9Constant.Constant.RewardAdScene[p0],
      levelType: $9Constant.Constant.RewardAdLevelType[0],
      levelName: this.getGameNameLabel(),
      step: this.currentLevelProgress.toString()
    });
  };
  _ctor.prototype.reportInterstitialAdVideo = function (p0) {
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_SHOW_INTERSTITIAL, {
      scene: p0,
      levelName: this.getGameNameLabel()
    });
  };
  _ctor.prototype.reportGamePass = function (p0) {
    var _fes = Math.floor(($9TimeUtils.TimeUtils.getTime() - $9GameData.GameData.passTime) / 1e3);
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_LEVEL_RESULT, {
      levelName: this.getGameNameLabel(),
      result: p0,
      time: _fes,
      levelId: this.getGameLevelLabel(),
      step: this.currentLevelProgress.toString()
    });
  };
  _ctor.prototype.reportGameKeyAction = function () {
    var _fny = Math.floor(($9TimeUtils.TimeUtils.getTime() - $9GameData.GameData.passTime) / 1e3);
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_KEY, {
      duration: _fny,
      levelNum: $9GameUser.GameUser.getInstance().currentLevel
    });
  };
  _ctor.prototype.reportGameShare = function (p0) {
    $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_GAME_SHARE, {
      scene: p0,
      result: "success",
      levelName: this.getGameNameLabel()
    });
  };
  _ctor.prototype.reportGameRank = function () {
    "" != $9GameUser.GameUser.getInstance().userName && $9PlatformUtils.PlatformUtils.isWechat() && $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_RANK, {
      openid: $9GameUser.GameUser.getInstance().openid,
      level: $9GameUser.GameUser.getInstance().currentLevel,
      score: 0,
      nickname: $9GameUser.GameUser.getInstance().userName,
      avatarurl: $9GameUser.GameUser.getInstance().userIcon
    });
  };
  _ctor.prototype.checkNewPlayUnlock = function (p0) {
    if (!(p0 > 7)) {
      var _fKH = null;
      var _fLl = 0;
      for (var _fLR = Object.keys($9Constant.Constant.NewPlayUnlockLevel); _fLl < _fLR.length; _fLl++) {
        var _fOk = _fLR[_fLl];
        if ($9Constant.Constant.NewPlayUnlockLevel[_fOk].level === p0 && !$9GameUser.GameUser.getInstance().getNewPlayUnlock(_fOk)) {
          _fKH = Number(_fOk);
          break;
        }
      }
      if (_fKH) {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.NewPlayPopup
        }, {
          key: _fKH
        });
        $9GameUser.GameUser.getInstance().setNewPlayUnlock(_fKH, true);
      }
    }
  };
  _ctor.prototype.checkCollection = function () {
    var _gas = $9GameUser.GameUser.getInstance().collectLevel;
    var _gbJ = $9GameUser.GameUser.getInstance().currentLevel;
    var _gda = _gbJ > 1 && _gas < $9Constant.Constant.CollectMaxLevel && _gas < _gbJ;
    _gda && ($9GameUser.GameUser.getInstance().collectRed = true);
    return _gda;
  };
  _ctor.prototype.checkDailyHeart = function (p0) {
    if (!($9GameUser.GameUser.getInstance().dailyHeart || 1 == p0)) {
      setTimeout(function () {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.DailyHeartPopup
        });
      }, 30);
      $9GameUser.GameUser.getInstance().dailyHeart = true;
    }
  };
  return _ctor;
}();
exports.GameManager = exp_GameManager;