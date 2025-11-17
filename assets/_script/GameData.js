Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameData = undefined;
var $9EventManager = require("EventManager");
var $9TimeUtils = require("TimeUtils");
var $9GameEvent = require("GameEvent");
var $9Constant = require("Constant");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var exp_GameData = function () {
  function _ctor() {}
  _ctor.resetTimeStop = function () {
    _ctor._isEventStopTime = false;
    _ctor._isBtnStopTime = false;
    _ctor._isPopupStopTime = [];
    _ctor._timeStart = true;
  };
  _ctor.setTimeStart = function () {
    this.timeStart = !_ctor._isEventStopTime && !_ctor._isBtnStopTime && !_ctor._isGuideTime && _ctor._isPopupStopTime.length <= 0;
  };
  Object.defineProperty(_ctor, "timeStart", {
    get() {
      return _ctor._timeStart;
    },
    set(p0) {
      _ctor._timeStart = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "isEventStopTime", {
    get() {
      return _ctor._isEventStopTime;
    },
    set(p0) {
      _ctor._isEventStopTime = p0;
      this.setTimeStart();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "isPopupStopTime", {
    get() {
      return this._isPopupStopTime;
    },
    set(p0) {
      this._isPopupStopTime = p0;
      this.setTimeStart();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.pushIsPopupStopTime = function (p0) {
    if (_ctor._isPopupStopTime.indexOf(p0) < 0) {
      _ctor._isPopupStopTime.push(p0);
      this.setTimeStart();
    }
  };
  _ctor.shiftPopupStopTime = function (p0) {
    var _Nn = _ctor._isPopupStopTime.indexOf(p0);
    if (!(_Nn < 0)) {
      _ctor._isPopupStopTime.splice(_Nn, 1);
      this.setTimeStart();
    }
  };
  Object.defineProperty(_ctor, "isBtnStopTime", {
    get() {
      return _ctor._isBtnStopTime;
    },
    set(p0) {
      _ctor._isBtnStopTime = p0;
      this.setTimeStart();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "isGuideTime", {
    get() {
      return _ctor._isGuideTime;
    },
    set(p0) {
      _ctor._isGuideTime = p0;
      this.setTimeStart();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.resetTodayDate = function () {
    var _bcQ = $9TimeUtils.TimeUtils.formatDate(new Date(), "yyyyMMdd");
    $9TimeUtils.TimeUtils.areNotInSameWeek($9GameUser.GameUser.getInstance().todayTime, $9TimeUtils.TimeUtils.getTime()) && $9GameUser.GameUser.getInstance().resetWeekData();
    if ($9GameUser.GameUser.getInstance().todayDate != _bcQ) {
      $9GameUser.GameUser.getInstance().resetDayData();
      $9GameUser.GameUser.getInstance().todayDate = _bcQ;
      $9GameUser.GameUser.getInstance().currentSaveDate = null;
    }
    _ctor.calcHeartTime();
    _ctor.getSaveGameData();
    $9GameUser.GameUser.getInstance().todayTime = $9TimeUtils.TimeUtils.getTime();
  };
  Object.defineProperty(_ctor, "passTime", {
    get() {
      return this._passTime;
    },
    set(p0) {
      this._passTime = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "serverRankData", {
    get() {
      return this._serverRankData;
    },
    set(p0) {
      this._serverRankData = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "saveGameData", {
    get() {
      return this._saveGameData;
    },
    set(p0) {
      this._saveGameData = p0;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor, "saveGamePocketData", {
    get() {
      return this._saveGamePocketData;
    },
    set(p0) {
      this._saveGamePocketData = p0;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.resetSaveGameData = function () {
    this._saveGameData = null;
    this._saveGamePocketData = null;
  };
  _ctor.setSaveGameData = function (p0, p1) {
    if ((null == p0 ? undefined : p0.length) && (null == p1 ? undefined : p1.length)) {
      var _bOG = [p0, p1.map(function (p2) {
        return [p2.position.x, p2.position.y, p2.colors, p2.whNums, p2.isVideo, p2.isLock, p2.lockColor, p2.lockNums, p2.isNull];
      })];
      $9GameUser.GameUser.getInstance().currentSaveDate = _bOG;
    }
  };
  _ctor.getSaveGameData = function () {
    var _bWA = $9GameUser.GameUser.getInstance().currentSaveDate;
    if (_bWA && !(_bWA.length < 2)) {
      _ctor.saveGamePocketData = _bWA[0];
      var _bZV = [];
      var _cax = 0;
      for (var _cbd = _bWA[1]; _cax < _cbd.length; _cax++) {
        var _ccK = _cbd[_cax];
        Array.isArray(_ccK) && _bZV.push({
          position: {
            x: _ccK[0],
            y: _ccK[1]
          },
          colors: _ccK[2],
          whNums: _ccK[3],
          isVideo: _ccK[4],
          isLock: _ccK[5],
          lockColor: _ccK[6],
          lockNums: _ccK[7],
          isNull: _ccK[8]
        });
      }
      _ctor.saveGameData = _bZV;
      $9GameUser.GameUser.getInstance().currentSaveDate = null;
    }
  };
  _ctor.calcHeartTime = function () {
    var _coU = $9TimeUtils.TimeUtils.getTime();
    var _cpV = $9GameUser.GameUser.getInstance();
    if (0 != _cpV.exitTime) {
      var _crM = Math.floor((_coU - _cpV.exitTime) / 1e3);
      if (_cpV.heart > $9Constant.Constant.MaxHeart) {
        var _cuv = _cpV.heartTime - _crM;
        if (_cuv > 0) {
          _cpV.heartTime = _cuv;
        } else {
          _cpV.heart = $9Constant.Constant.MaxHeart;
          _cpV.heartTime = 0;
        }
      } else if (_cpV.heartTime > _crM) {
        _cpV.heartTime = _cpV.heartTime - _crM;
      } else {
        var _cCd = _crM - _cpV.heartTime;
        var _cDk = 1 + Math.floor(_cCd / $9Constant.Constant.HeartIntervalTime);
        var _cEY = _cpV.heart + _cDk;
        var _cGb = Math.min(_cEY, $9Constant.Constant.MaxHeart);
        var _cHz = _cCd % $9Constant.Constant.HeartIntervalTime;
        _cpV.heart = _cGb;
        _cpV.heartTime = _cEY >= $9Constant.Constant.MaxHeart ? 0 : _cHz;
      }
    }
  };
  _ctor.useHeart = function () {
    var _cME = $9GameUser.GameUser.getInstance();
    _cME.heart <= 0 || _cME.heart <= $9Constant.Constant.MaxHeart && (_cME.heart--, (_cME.heartTime <= 0 || _cME.heartTime >= $9Constant.Constant.HeartIntervalTime) && (_cME.heartTime = $9Constant.Constant.HeartIntervalTime), $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART));
  };
  _ctor.setFullHeart = function () {
    var _cVr = $9GameUser.GameUser.getInstance();
    if (_cVr.heart <= $9Constant.Constant.MaxHeart) {
      _cVr.heart = $9Constant.Constant.MaxHeart;
      _cVr.heartTime = 0;
    }
  };
  _ctor.setInfiniteHeart = function (p0) {
    var _daG = $9GameUser.GameUser.getInstance();
    _daG.heart <= $9Constant.Constant.MaxHeart && (_daG.heartTime = 0);
    _daG.heart = $9Constant.Constant.MaxHeart + 1;
    _daG.heartTime += p0;
  };
  _ctor.gameStatus = $9GameEmun.GameStatus.NONE;
  _ctor.showWXCollectionReward = false;
  _ctor.showTTPushCardSign = false;
  _ctor.showTTPushCardRecall = false;
  _ctor.isTTSidebarCardScene = false;
  _ctor.isLaunchFromTTSidebarCard = false;
  _ctor.isOwnAd = true;
  _ctor.isFromMyApp = false;
  _ctor.isSidebarCardScene = false;
  _ctor.isAddDesktop = false;
  _ctor.isDesktopEnter = false;
  _ctor.ksIsAvailable = false;
  _ctor.isAddCommonUse = false;
  _ctor.startTranscribeTime = 0;
  _ctor.adConvertShareConfigure = {
    s1: [3, 1, 6],
    s2: [3, 1, 6]
  };
  _ctor.adConvertShareFailNum = 0;
  _ctor.shareConfig = [];
  _ctor.clickLocation = null;
  _ctor.showGameEntrance = true;
  _ctor.addDeskTop = false;
  _ctor.issuerComeIn = false;
  _ctor.isFeedGameComeIn = false;
  _ctor.shareLevelId = null;
  _ctor.onlinePlaytime = 0;
  _ctor.safeAreaY = 0;
  _ctor._timeStart = true;
  _ctor._isEventStopTime = false;
  _ctor._isPopupStopTime = [];
  _ctor._isBtnStopTime = false;
  _ctor._isGuideTime = false;
  _ctor._serverRankData = null;
  _ctor._saveGameData = null;
  _ctor._saveGamePocketData = null;
  _ctor._passTime = 0;
  return _ctor;
}();
exports.GameData = exp_GameData;