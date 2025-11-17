var _0x20b07d2;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameScene = undefined;
var $9AudioManager = require("AudioManager");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9PopupManager = require("PopupManager");
var $9ToastManager = require("ToastManager");
var $9BaseScene = require("BaseScene");
var $9ArrayUtils = require("ArrayUtils");
var $9NodeUtils = require("NodeUtils");
var $9SpineUtils = require("SpineUtils");
var $9TypeUtils = require("TypeUtils");
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9Constant = require("Constant");
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9ConfigManager = require("ConfigManager");
var $9GameManager = require("GameManager");
var $9CupComp = require("CupComp");
var $9GameUIComp = require("GameUIComp");
var $9GuideComp = require("GuideComp");
var $9PocketComp = require("PocketComp");
var $9PropComp = require("PropComp");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GameScene = function (p0) {
  function _ctor() {
    var _cZG = null !== p0 && p0.apply(this, arguments) || this;
    _cZG.contentNode = null;
    _cZG.shadowMgr = null;
    _cZG.cupMgr = null;
    _cZG.pocketMgr = null;
    _cZG.effectFrontMgr = null;
    _cZG.effectMgr = null;
    _cZG.pocketParent = null;
    _cZG.uiNode = null;
    _cZG.uiNodeComp = null;
    _cZG.guideNode = null;
    _cZG.guideNodeComp = null;
    _cZG.levelIndex = 0;
    _cZG.LevelConfData = [];
    _cZG.SavePocketData = [];
    _cZG.gameStatus = $9GameEmun.GameStatus.NONE;
    _cZG.selectCup = null;
    _cZG.totalWaterNum = 0;
    _cZG.needCollectCupNum = 0;
    _cZG.collectedCupNum = 0;
    _cZG.correctFullCupArr = {};
    _cZG.cupNodeArr = {};
    _cZG.pocketColorArr = [];
    _cZG.mPourAction = null;
    _cZG.isCheckingPack = false;
    _cZG.showAdFingerTime = 15;
    _cZG.showAdFingerTimer = 0;
    _cZG.isShowAdFinger = false;
    _cZG.haveVideoCupNum = 0;
    _cZG.checkLockPocketLen = 0;
    return _cZG;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "pourAction", {
    get: function get() {
      return this.mPourAction;
    },
    set: function set(p1) {
      this.mPourAction = p1;
      this.showBtnUndo();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.setGameProgress = function () {
    $9GameManager.GameManager.getInstance().currentLevelProgress = Math.floor(this.collectedCupNum / this.needCollectCupNum * 100);
  };
  _ctor.prototype.getCupNode = function (p1) {
    return this.cupNodeArr[p1];
  };
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
    this.initAdaptation();
    $9AudioManager.AudioManager.getInstance().playBGM($9GameConfig.AudioName.Bgm);
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
  };
  _ctor.prototype.initNode = function () {
    this.contentNode = $9NodeUtils.NodeUtils.getChild('content', this.node);
    this.shadowMgr = $9NodeUtils.NodeUtils.getChild("content/shadowMgr", this.node);
    this.cupMgr = $9NodeUtils.NodeUtils.getChild("content/cupMgr", this.node);
    this.effectFrontMgr = $9NodeUtils.NodeUtils.getChild("content/effectFrontMgr", this.node);
    this.pocketMgr = $9NodeUtils.NodeUtils.getChild("content/pocketMgr", this.node);
    this.effectMgr = $9NodeUtils.NodeUtils.getChild("content/effectMgr", this.node);
    this.pocketParent = $9NodeUtils.NodeUtils.getChild("layout", this.pocketMgr);
    this.uiNode = $9NodeUtils.NodeUtils.getChild('ui', this.node);
    this.uiNodeComp = this.uiNode.getComponent($9GameUIComp.GameUIComp);
    this.guideNode = $9NodeUtils.NodeUtils.getChild("guide", this.node);
    this.guideNodeComp = this.guideNode.getComponent($9GuideComp.GuideComp);
    this.guideNode.active = false;
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_USE_PROP, this.onUseProp, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_POCKET, this.onUnlockPocket, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_BOTTLE, this.onUnlockBottle, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_WATER, this.onUnlockWater, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_SHUFFLE_WATER, this.handleShuffleEnd, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_NEXT_LEVEL, this.nextLevel, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_RESTART, this.restart, this);
    this.regisEvent($9SysEvent.SysEvent.EVENT_SYS_PLAYER_CLICK, this.handlePlayerClick, this);
    this.regisEvent($9SysEvent.SysEvent.EVENT_SYS_SCENE_CHANGE, this.onSceneChange, this);
    this.regisEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_HIDE, this.onAppHide, this);
  };
  _ctor.prototype.initBtn = function () {};
  _ctor.prototype.onSceneChange = function () {
    if (1 != this.levelIndex && this.gameStatus != $9GameEmun.GameStatus.OVER) {
      $9GameData.GameData.saveGameData = this.LevelConfData;
      $9GameData.GameData.saveGamePocketData = this.getPocketColorArr();
      console.log("保存游戏数据", $9GameData.GameData.saveGameData);
    }
  };
  _ctor.prototype.onAppHide = function () {
    1 != this.levelIndex && this.gameStatus != $9GameEmun.GameStatus.OVER && $9GameData.GameData.setSaveGameData(this.getPocketColorArr(), this.LevelConfData);
  };
  _ctor.prototype.initAdaptation = function () {
    var _eQi = cc.view.getDesignResolutionSize();
    var _eRn = cc.view.getVisibleSize();
    var _eSj = _eQi.height / _eQi.width;
    var _eTp = _eRn.height / _eRn.width / _eSj;
    var _eUH = 0;
    _eTp > 1 && (_eUH = 30 * _eTp);
    this.cupMgr.setPosition(0, _eUH);
    this.effectFrontMgr.setPosition(0, _eUH);
    this.effectMgr.setPosition(0, _eUH);
    this.shadowMgr.setPosition(0, _eUH);
  };
  _ctor.prototype.handlePlayerClick = function () {
    this.showAdFingerTimer = 0;
    this.isShowAdFinger = false;
    this.hideAdCupFingerTip();
  };
  _ctor.prototype.onUseProp = function (p1) {
    if (null != p1 && null != p1 && this.gameStatus === $9GameEmun.GameStatus.GAMING) {
      var _fgt = true;
      switch (p1) {
        case $9GameEmun.GameProp.Shuffle:
          console.warn("使用道具:洗牌");
          this.handleShuffle();
          _fgt = false;
          break;
        case $9GameEmun.GameProp.Undo:
          console.warn('使用道具:撤销');
          _fgt = this.handleUndo();
          break;
        case $9GameEmun.GameProp.AddBottle:
          console.warn("使用道具:加瓶子");
          _fgt = this.handleAddBottle();
      }
      _fgt && this.handleUseProp(p1);
    }
  };
  _ctor.prototype.handleUseProp = function (p1) {
    $9GameUser.GameUser.getInstance().setPropNum(p1, $9GameUser.GameUser.getInstance().getPropNum(p1) - 1);
    $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_PROP);
  };
  _ctor.prototype.onUnlockPocket = function (p1) {
    this.updatePocket(p1);
    this.checkPack();
  };
  _ctor.prototype.onUnlockBottle = function () {
    this.haveVideoCupNum--;
    this.handlePlayerClick();
  };
  _ctor.prototype.onUnlockWater = function (p1) {
    var _fCZ = $9GameManager.GameManager.getInstance().getSpineWhtNode();
    if (_fCZ) {
      var _fEX = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(p1.cupNode, this.effectMgr);
      _fCZ.setPosition(_fEX.x, _fEX.y - $9Constant.Constant.Half_BottleHeight + (p1.drakNum - 2) * $9Constant.Constant.GridHeight);
      _fCZ.parent = this.effectMgr;
      $9SpineUtils.SpineUtils.playCallBack(_fCZ, "animation2", false, function () {
        $9GameManager.GameManager.getInstance().destroySpineWhtNode(_fCZ);
      });
    }
  };
  _ctor.prototype.readLevelData = function () {
    if ($9GameData.GameData.saveGameData) {
      this.LevelConfData = $9GameData.GameData.saveGameData;
      this.SavePocketData = $9GameData.GameData.saveGamePocketData;
      $9GameData.GameData.resetSaveGameData();
    } else {
      var _fUe = $9ConfigManager.ConfigManager.getInstance().getConfTotal(this.levelIndex);
      if (!_fUe) {
        var _fWv = $9ConfigManager.ConfigManager.getInstance().getConfTotalLen();
        var _fYa = _fWv - 15;
        var _fYQ = (this.levelIndex - _fWv) % _fYa;
        _fUe = $9ConfigManager.ConfigManager.getInstance().getConfTotal(15 + _fYQ);
      }
      this.LevelConfData = $9GameManager.GameManager.getInstance().mapCupData($9TypeUtils.TypeUtils.deepCopy(_fUe));
    }
    var _gev = [];
    var _geV = new Map();
    for (var _gfH = 0; _gfH < this.LevelConfData.length; _gfH++) {
      var _ghk = this.LevelConfData[_gfH];
      _ghk.id = _gfH;
      _ghk.isNull = _ghk.isNull || 0;
      var _gjT = _ghk.colors.length;
      this.totalWaterNum += _gjT;
      for (var _glK = 0; _glK < _gjT; _glK++) {
        var _gmZ = _ghk.colors[_glK];
        _geV.has(_gmZ) || _geV.set(_gmZ, 0);
        _geV.set(_gmZ, _geV.get(_gmZ) + 1);
        if ((_gEr = _geV.get(_gmZ)) % 4 == 0) {
          this.pocketColorArr.push(_gmZ);
          _geV.set(_gmZ, 0);
        }
      }
      _ghk.isLock && _gev.push.apply(_gev, _ghk.colors);
      _ghk.isVideo && this.haveVideoCupNum++;
    }
    this.totalWaterNum % 4 != 0 && cc.error('!!!水块数量必须是4的倍数!!!');
    this.needCollectCupNum = this.totalWaterNum / 4;
    if (1 != this.levelIndex && (this.pocketColorArr = $9ArrayUtils.ArrayUtils.shuffleArray(this.pocketColorArr), _gev.length > 0)) {
      var _gBI = $9ArrayUtils.ArrayUtils.statsCount(_gev);
      var _gCX = 0;
      for (var _gDD in _gBI) {
        var _gEr = _gBI[_gDD] % 4 == 0 ? _gBI[_gDD] / 4 : 1 + Math.floor(_gBI[_gDD] / 4);
        for (_gfH = 0; _gfH < _gEr; _gfH++) {
          _gCX++;
          var _gIF = this.pocketColorArr.indexOf(Number(_gDD));
          if (-1 != _gIF) {
            var _gKO = this.pocketColorArr.splice(_gIF, 1)[0];
            this.pocketColorArr.push(_gKO);
          }
        }
      }
      this.checkLockPocketLen = _gCX;
    }
    console.log("总水块数量:", this.totalWaterNum, "需要收集的杯子数量:", this.needCollectCupNum);
    console.log("待收集的包颜色:", this.pocketColorArr);
    console.log("检查解锁包的长度:", this.checkLockPocketLen);
  };
  _ctor.prototype.update = function (p1) {
    if (!(this.isShowAdFinger || 0 != $9SysData.SysData.getInstance().playRewardVideoAd || this.gameStatus !== $9GameEmun.GameStatus.GAMING)) {
      if (this.showAdFingerTimer > this.showAdFingerTime) {
        this.showAdCupFingerTip();
      } else {
        this.showAdFingerTimer += p1;
      }
    }
  };
  _ctor.prototype.initData = function () {
    this.setGameStatus($9GameEmun.GameStatus.NONE);
    this.LevelConfData.length = 0;
    this.SavePocketData.length = 0;
    this.levelIndex = $9GameUser.GameUser.getInstance().currentLevel;
    this.selectCup = null;
    this.totalWaterNum = 0;
    this.needCollectCupNum = 0;
    this.collectedCupNum = 0;
    this.pocketColorArr.length = 0;
    this.pourAction = null;
    this.isCheckingPack = false;
    this.haveVideoCupNum = 0;
    this.cupMgr.children.forEach(function (p1) {
      p1.destroy();
    });
    this.shadowMgr.children.forEach(function (p1) {
      p1.destroy();
    });
    $9ArrayUtils.ArrayUtils.resetObject(this.correctFullCupArr);
    $9ArrayUtils.ArrayUtils.resetObject(this.cupNodeArr);
    $9GameManager.GameManager.getInstance().currentLevelProgress = 0;
    $9GameData.GameData.passTime = new Date().getTime();
    this.uiNodeComp.initView();
    this.guideNodeComp.initData(this.levelIndex);
    this.handlePlayerClick();
    this.readLevelData();
    $9GameManager.GameManager.getInstance().checkNewPlayUnlock(this.levelIndex);
    $9GameManager.GameManager.getInstance().checkDailyHeart(this.levelIndex);
  };
  _ctor.prototype.startAfter = function () {
    p0.prototype.startAfter.call(this);
    this.prepareStart();
  };
  _ctor.prototype.prepareStart = function () {
    var _hBW = this;
    this.initData();
    $9GameManager.GameManager.getInstance().reportGamePass('start');
    this.scheduleOnce(function () {
      _hBW.startGame();
    });
  };
  _ctor.prototype.nextLevel = function () {
    var _hGQ = this;
    $9GameData.GameData.resetSaveGameData();
    this.initData();
    $9GameManager.GameManager.getInstance().reportGamePass("start");
    this.scheduleOnce(function () {
      _hGQ.startGame();
    });
  };
  _ctor.prototype.restart = function () {
    var _hMC = this;
    $9GameData.GameData.resetSaveGameData();
    this.initData();
    $9GameManager.GameManager.getInstance().reportGamePass("restart");
    this.scheduleOnce(function () {
      _hMC.startGame();
    });
  };
  _ctor.prototype.startGame = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _hTH = this;
      return cc__generator(this, function (p1) {
        switch (p1.label) {
          case 0:
            this.contentNode.scale = 1.2;
            return [4, this.generateCups()];
          case 1:
            p1.sent();
            return [4, this.generatePocket()];
          case 2:
            p1.sent();
            cc.tween(this.contentNode).to(0.3, {
              scale: 1
            }, {
              easing: 'sineOut'
            }).call(function () {
              _hTH.continueGame();
              _hTH.guideNodeComp.startGuide();
            }).delay(1).call(function () {
              _hTH.checkPack();
            }).start();
            this.showBtnAddBottle();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.generateCups = function () {
    var _ilk = this;
    return new Promise(function (p1) {
      var _imK = cc.v3(0, 0, 0);
      for (var _inD = 0; _inD < _ilk.LevelConfData.length; _inD++) {
        var _ipn = _ilk.cupMgr.children[_inD];
        var _iqz = _ilk.LevelConfData[_inD];
        if (_iqz.isNull) {
          _ilk.cupNodeArr[_iqz.id] = null;
        } else {
          var _itP = _ilk.shadowMgr.children[_inD];
          _ipn || (_ipn = $9GameManager.GameManager.getInstance().getCupNode());
          _itP || (_itP = $9GameManager.GameManager.getInstance().getShadowNode());
          if (!_ipn || !_itP) {
            cc.error('!!!创建杯子或影子失败!!!');
            break;
          }
          _ilk.cupMgr.addChild(_ipn);
          _ilk.shadowMgr.addChild(_itP);
          _imK.x = _iqz.position.x;
          _imK.y = _iqz.position.y + $9Constant.Constant.Half_BottleHeight;
          _ipn.setPosition(_imK);
          _itP.setPosition(_imK.x + $9Constant.Constant.Bottle_Shadow_DiffX, _imK.y - $9Constant.Constant.BottleHeight + $9Constant.Constant.Bottle_Shadow_DiffY);
          _ilk.cupNodeArr[_iqz.id] = _ipn;
          var _iKY = _ipn.getComponent($9CupComp.CupComp);
          _iKY && _iKY.initData(_iqz, _ilk.onClickCup.bind(_ilk));
          _iKY && (_iKY.shadowNode = _itP);
          _iKY.isCollect() && _ilk.setCorrectFullCupArr(_iKY);
        }
      }
      p1(true);
    });
  };
  _ctor.prototype.generatePocket = function () {
    var _iTb = this;
    return new Promise(function (p1) {
      if (0 == _iTb.pocketColorArr.length) {
        return p1(true);
      }
      for (var _iWy = 0; _iWy < _iTb.pocketParent.children.length; _iWy++) {
        var _iYq = _iTb.pocketParent.children[_iWy].getComponent($9PocketComp.PocketComp);
        if (_iYq) {
          var _jaU = _iTb.SavePocketData[_iWy];
          if (_jaU) {
            var _jcM = _iTb.pocketColorArr.indexOf(_jaU);
            if (-1 != _jcM) {
              _iTb.pocketColorArr.splice(_jcM, 1);
              _iYq.initData(false, _jaU);
              continue;
            }
          }
          var _jij = _iWy > 1;
          var _jja = _jij ? 0 : _iTb.pocketColorArr.shift() || 0;
          _iYq.initData(_jij, _jja);
        }
      }
      p1(true);
    });
  };
  _ctor.prototype.continueGame = function () {
    this.setGameStatus($9GameEmun.GameStatus.GAMING);
  };
  _ctor.prototype.setGameStatus = function (p1) {
    p1 != this.gameStatus && (this.gameStatus = p1);
  };
  _ctor.prototype.getGameStatus = function () {
    return this.gameStatus;
  };
  _ctor.prototype.onClickCup = function (p1) {
    if (this.gameStatus != $9GameEmun.GameStatus.USING_PROP) {
      if (this.gameStatus === $9GameEmun.GameStatus.GAMING) {
        this.selectCup ? this.selectCup == p1 ? (this.selectCup.doUnSelect(), this.selectCup = null) : this.checkPour(this.selectCup, p1) ? this.startPour(this.selectCup, p1) : (this.selectCup.doUnSelect(), this.selectCup = null, this.selectCup = p1, this.selectCup.doSelect()) : 0 != p1.pouring || p1.isEmpty() || (this.selectCup = p1, this.selectCup.doSelect()), 1 == this.levelIndex && $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_CLICK_BOTTLE);
      }
    } else {
      p1.shuffleWater();
    }
  };
  _ctor.prototype.checkPour = function (p1, p2) {
    return !(p1.isEmpty() || !p2.isEmpty() && (p2.isFull() ? ($9ToastManager.ToastManager.getInstance().show('瓶子已满啦!'), 1) : p1.getTopColorId() !== p2.getTopColorId() && ($9ToastManager.ToastManager.getInstance().show("最上面一层颜色相同才可以倒入"), 1)));
  };
  _ctor.prototype.startPour = function (p1, p2) {
    var _jQJ = p1.getTopColorId();
    var _jRG = p1.getLayerPourWater();
    var _jSH = p2.getLayerAddWater();
    var _jTH = Math.min(_jRG, _jSH);
    if (!(_jTH <= 0 || !_jQJ)) {
      this.pourAction = {
        fromId: p1.getId(),
        toId: p2.getId(),
        colorId: _jQJ,
        num: _jTH
      };
      this.selectCup = null;
      p2.pouring = true;
      p1.pouring = true;
      this.pourWater(p1, p2, _jQJ, _jTH);
      this.continueGame();
    }
  };
  _ctor.prototype.pourWater = function (p1, p2, p3, p4) {
    return cc__awaiter(this, undefined, undefined, function () {
      var _kfS;
      var _kgp;
      var _kgM = this;
      return cc__generator(this, function (p5) {
        switch (p5.label) {
          case 0:
            _kfS = p1.node.position.x === p2.node.position.x ? p1.node.convertToWorldSpaceAR(cc.v3()).x >= 600 ? -1 : 1 : p1.node.position.x > p2.node.position.x ? 1 : -1;
            _kgp = cc.v3(p2.node.position.x + (-1 == _kfS ? 20 : -20), p2.node.position.y);
            return [4, p1.waterOut({
              color: p3,
              num: p4,
              dir: _kfS,
              pos: _kgp,
              callback: function callback() {
                p2.waterIn(p3, p4, function () {
                  return _kgM.tarEndAct(p1, p2);
                });
              }
            })];
          case 1:
            p5.sent();
            p2.pouring = false;
            p1.pouring = false;
            this.updateCollectData(p2);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.tarEndAct = function () {};
  _ctor.prototype.updateCollectData = function (p1) {
    var _kFd = this;
    if (p1.isCollect() || p1.isCollected()) {
      this.pourAction = null;
      p1.doCollected().then(function () {
        _kFd.setCorrectFullCupArr(p1);
        _kFd.checkPack();
        if (_kFd.checkGameOver2()) {
          _kFd.handlePlayerClick();
          _kFd.setGameStatus($9GameEmun.GameStatus.PAUSE);
        }
      });
    }
  };
  _ctor.prototype.setCorrectFullCupArr = function (p1) {
    var _kPd = p1.getTopColorId();
    this.correctFullCupArr[_kPd] || (this.correctFullCupArr[_kPd] = {
      cupId: []
    });
    this.correctFullCupArr[_kPd].cupId.push(p1.getId());
  };
  _ctor.prototype.checkPack = function () {
    if (!this.isCheckingPack) {
      this.isCheckingPack = true;
      this.batchHandlePack();
    }
  };
  _ctor.prototype.batchCheckPack = function () {
    var _kXU = [];
    for (var _kYz = 0; _kYz < this.pocketParent.children.length; _kYz++) {
      var _lak = this.pocketParent.children[_kYz];
      var _lbv = _lak.getComponent($9PocketComp.PocketComp);
      var _lcN = _lbv && _lbv.getPackColorId();
      var _lea = this.correctFullCupArr[_lcN];
      if (_lcN && _lea && _lea.cupId.length > 0) {
        var _lgz = _lea.cupId.shift();
        var _lhy = this.cupNodeArr[_lgz];
        if (_lhy) {
          _kXU.push({
            cupNode: _lhy,
            pocketNode: _lak
          });
        } else {
          cc.error("cupNode is null!!!:cupId:", _lgz, "cupNodeArr:", this.cupNodeArr);
        }
      }
    }
    return _kXU;
  };
  _ctor.prototype.handlePack = function (p1, p2, p3) {
    undefined === p3 && (p3 = 0);
    return cc__awaiter(this, undefined, undefined, function () {
      var _lsr;
      var _lsO;
      var _ltl;
      var _ltI = this;
      return cc__generator(this, function (p4) {
        switch (p4.label) {
          case 0:
            _lsr = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(p2, this.cupMgr);
            _lsO = p2.getComponent($9PocketComp.PocketComp);
            _ltl = _lsO.getPackColorId();
            p1.zIndex = $9Constant.Constant.ZIndexPourWater;
            return [4, new Promise(function (p5) {
              cc.tween(p1).delay(p3).call(function () {
                _ltI.destroyCupShadow(p1);
              }).to(0.2, {
                position: cc.v3(_lsr.x, _lsr.y + $9Constant.Constant.Half_BottleHeight + 100)
              }, {
                easing: 'sineOut'
              }).call(p5).start();
            })];
          case 1:
            p4.sent();
            this.destroyCup(p1);
            return [4, _lsO.onPocketAction()];
          case 2:
            p4.sent();
            this.setCollectedCupData(_ltl);
            this.updatePocket(p2);
            return [2, true];
        }
      });
    });
  };
  _ctor.prototype.destroyCup = function (p1) {
    var _lSI = p1.getComponent($9CupComp.CupComp);
    if (_lSI) {
      var _lUu = _lSI.getId();
      _lSI.doDestroy();
      this.cupNodeArr[_lUu] = null;
    }
  };
  _ctor.prototype.destroyCupShadow = function (p1) {
    var _lYi = p1.getComponent($9CupComp.CupComp);
    _lYi && _lYi.doDestroyShadow();
  };
  _ctor.prototype.batchHandlePack = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _mcR;
      var _mdo = this;
      return cc__generator(this, function (p1) {
        switch (p1.label) {
          case 0:
            p1.trys.push([0,, 6, 7]);
            p1.label = 1;
          case 1:
            if (null == (_mcR = this.batchCheckPack()) ? undefined : _mcR.length) {
              return [4, Promise.all(_mcR.map(function (p2, p3) {
                return _mdo.handlePack(p2.cupNode, p2.pocketNode, 0.2 * p3);
              }))];
            } else {
              return [3, 3];
            }
          case 2:
            p1.sent();
            this.showBtnAddBottle();
            return [3, 1];
          case 3:
            if (this.checkGameOver()) {
              return [4, this.disappearEmptyBottle()];
            } else {
              return [3, 5];
            }
          case 4:
            p1.sent();
            this.gameSuccess();
            p1.label = 5;
          case 5:
            return [3, 7];
          case 6:
            this.isCheckingPack = false;
            return [7];
          case 7:
            return [2];
        }
      });
    });
  };
  _ctor.prototype.disappearEmptyBottle = function () {
    var _mCZ = this;
    return new Promise(function (p1) {
      for (var _mEE in _mCZ.cupNodeArr) {
        var _mFD = _mCZ.cupNodeArr[_mEE];
        if (_mFD) {
          var _mHn = _mFD.getComponent($9CupComp.CupComp);
          _mHn && _mHn.disappearEmpty();
        }
      }
      cc.tween(_mCZ.node).delay(0.3).call(function () {
        p1(true);
      }).start();
    });
  };
  _ctor.prototype.setCollectedCupData = function (p1) {
    this.collectedCupNum++;
    this.setGameProgress();
    this.checkUnlockCup(p1);
  };
  _ctor.prototype.checkUnlockCup = function (p1) {
    var _mQY = [];
    for (var _mRD = 0; _mRD < this.cupMgr.children.length; _mRD++) {
      var _mTi = this.cupMgr.children[_mRD];
      (_mZN = _mTi.getComponent($9CupComp.CupComp)) && _mZN.isLock() && _mQY.push(_mTi);
    }
    if (0 != _mQY.length && p1) {
      var _mXD = 0;
      for (var _mYj = _mQY; _mXD < _mYj.length; _mXD++) {
        var _mZN;
        if ((_mZN = _mYj[_mXD].getComponent($9CupComp.CupComp)) && (0 == _mZN.getLockColor() || _mZN.getLockColor() == p1)) {
          var _nds = _mZN.getLockNum();
          _nds--;
          _mZN.setLockNum(_nds);
        }
      }
    }
  };
  _ctor.prototype.updatePocket = function (p1) {
    var _nhz = p1.getComponent($9PocketComp.PocketComp);
    if (_nhz && !_nhz.getIsLock()) {
      var _njO = this.getPocketColorId();
      if (_njO) {
        var _nlm = this.pocketColorArr.indexOf(_njO);
        if (-1 != _nlm) {
          this.pocketColorArr.splice(_nlm, 1);
        } else {
          _njO = this.pocketColorArr.shift();
        }
      } else {
        _njO = this.pocketColorArr.shift();
      }
      _njO = _njO || 0;
      _nhz.setColor(_njO);
    }
  };
  _ctor.prototype.getEmptyCupId = function () {
    for (var _nue in this.cupNodeArr) {
      if (!this.cupNodeArr[_nue]) {
        return Number(_nue);
      }
    }
    return null;
  };
  _ctor.prototype.showBtnAddBottle = function () {
    var _nys = null != this.getEmptyCupId();
    this.uiNodeComp.setBtnAddBottleGray(!_nys);
  };
  _ctor.prototype.showBtnUndo = function () {
    var _nBC = null !== this.mPourAction;
    this.uiNodeComp.setBtnUndoGray(!_nBC);
  };
  _ctor.prototype.gameSuccess = function () {
    this.setGameStatus($9GameEmun.GameStatus.WIN);
    console.warn('游戏胜利!!!');
    this.showGameSuccess();
  };
  _ctor.prototype.showGameSuccess = function () {
    if (this.gameStatus == $9GameEmun.GameStatus.WIN) {
      this.setGameStatus($9GameEmun.GameStatus.OVER);
      $9GameManager.GameManager.getInstance().reportGamePass("success");
      $9GameManager.GameManager.getInstance().reportGameKeyAction();
      $9GameManager.GameManager.getInstance().setGameNextLevel();
      if ($9GameManager.GameManager.getInstance().checkCollection()) {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.GetCollectPopup
        }, {
          closeCallback: function closeCallback() {
            $9PopupManager.PopupManager.getInstance().showAtOnce({
              info: $9UIConfig.PopupConfig.SuccessPopup
            });
          }
        });
      } else {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.SuccessPopup
        });
      }
    }
  };
  _ctor.prototype.checkGameOver = function () {
    return this.collectedCupNum >= this.needCollectCupNum;
  };
  _ctor.prototype.checkGameOver2 = function () {
    var _ocN = true;
    for (var _odu in this.cupNodeArr) {
      var _oem = this.cupNodeArr[_odu];
      if (_oem) {
        var _ofN = _oem.getComponent($9CupComp.CupComp);
        if (!_ofN || !_ofN.isComplete()) {
          _ocN = false;
          break;
        }
      }
    }
    console.log('游戏结束:', _ocN);
    return _ocN;
  };
  _ctor.prototype.handleAddBottle = function () {
    var _omb = this.getEmptyCupId();
    if (null == _omb) {
      return false;
    }
    var _ooc = $9GameManager.GameManager.getInstance().getCupNode();
    var _opw = $9GameManager.GameManager.getInstance().getShadowNode();
    _ooc && this.cupMgr.addChild(_ooc);
    _opw && this.shadowMgr.addChild(_opw);
    if (!_ooc || !_opw) {
      cc.error("!!!创建杯子或影子失败!!!");
      return false;
    }
    var _ouX = cc.v3(0, 0, 0);
    _ouX.x = this.LevelConfData[_omb].position.x;
    _ouX.y = this.LevelConfData[_omb].position.y + $9Constant.Constant.Half_BottleHeight;
    this.LevelConfData[_omb].isNull = 0;
    var _ozM = this.LevelConfData[_omb];
    _ooc.setPosition(_ouX);
    _opw.setPosition(_ouX.x + $9Constant.Constant.Bottle_Shadow_DiffX, _ouX.y - $9Constant.Constant.BottleHeight + $9Constant.Constant.Bottle_Shadow_DiffY);
    var _oEQ = _ooc.getComponent($9CupComp.CupComp);
    _oEQ && _oEQ.initData(_ozM, this.onClickCup.bind(this));
    _oEQ && (_oEQ.shadowNode = _opw);
    this.cupNodeArr[_omb] = _ooc;
    this.playAddBottleEffect(_ouX);
    this.showBtnAddBottle();
    this.handlePlayerClick();
    return true;
  };
  _ctor.prototype.playAddBottleEffect = function (p1) {
    var _oNt = $9GameManager.GameManager.getInstance().getAddBottleNode();
    if (_oNt) {
      _oNt.parent = this.effectMgr;
      _oNt.setPosition(p1.x, p1.y - $9Constant.Constant.Half_BottleHeight);
      $9SpineUtils.SpineUtils.playCallBack(_oNt, "bao", false, function () {
        $9GameManager.GameManager.getInstance().destroyAddBottleNode(_oNt);
      });
    } else {
      cc.error("!!!未找到添加瓶子特效预制体");
    }
  };
  _ctor.prototype.handleShuffle = function () {
    var _oXG = false;
    for (var _oYo in this.cupNodeArr) {
      var _oZg = this.cupNodeArr[_oYo];
      if (_oZg) {
        var _paH = _oZg.getComponent($9CupComp.CupComp);
        if (_paH && !_paH.isUnShuffle()) {
          _oXG = true;
          _paH.doShuffle();
          this.addShuffleEffect(_oZg);
        }
      }
    }
    if (_oXG) {
      this.uiNodeComp.showShuffleTip();
      this.setGameStatus($9GameEmun.GameStatus.USING_PROP);
    }
    return _oXG;
  };
  _ctor.prototype.addShuffleEffect = function (p1) {
    if (p1) {
      var _pkE = $9GameManager.GameManager.getInstance().getShufflePrefab();
      if (_pkE) {
        var _pmH = cc.instantiate(_pkE);
        _pmH.parent = this.effectFrontMgr;
        var _poG = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(p1, this.effectFrontMgr);
        _pmH.setPosition(_poG.x, _poG.y - $9Constant.Constant.Half_BottleHeight - 110);
        $9SpineUtils.SpineUtils.play(_pmH, "idle", true);
      } else {
        cc.error("!!!未找到洗牌预制体");
      }
    }
  };
  _ctor.prototype.removeAllShuffleEffect = function () {
    this.effectFrontMgr.children.forEach(function (p1) {
      p1.destroy();
    });
  };
  _ctor.prototype.handleUndo = function () {
    if (this.pocketColorArr.length <= 0) {
      return false;
    }
    var _pAZ = this.pourAction;
    if (!_pAZ) {
      return false;
    }
    var _pCO = this.cupNodeArr[_pAZ.fromId];
    var _pDT = this.cupNodeArr[_pAZ.toId];
    if (!_pCO || !_pDT) {
      return false;
    }
    var _pGm = _pCO.getComponent($9CupComp.CupComp);
    var _pHz = _pDT.getComponent($9CupComp.CupComp);
    _pGm && _pGm.addWaterImmediately(_pAZ.colorId, _pAZ.num);
    _pHz && _pHz.removeTopWaterImmediately(_pAZ.num);
    this.pourAction = null;
    return true;
  };
  _ctor.prototype.handleShuffleEnd = function (p1) {
    for (var _pOi in this.cupNodeArr) {
      var _pPa = this.cupNodeArr[_pOi];
      if (_pPa) {
        var _pQB = _pPa.getComponent($9CupComp.CupComp);
        _pQB && !_pQB.isUnShuffle() && _pQB.doUnShuffle();
      }
    }
    if (p1) {
      this.handleUseProp($9GameEmun.GameProp.Shuffle);
      $9ToastManager.ToastManager.getInstance().show('打乱成功!!!');
    }
    this.uiNodeComp.hideShuffleTip();
    this.removeAllShuffleEffect();
    this.setGameStatus($9GameEmun.GameStatus.GAMING);
  };
  _ctor.prototype.showAdCupFingerTip = function () {
    if (!this.effectMgr.getChildByName('fingerNode')) {
      if (this.haveVideoCupNum > 0) {
        var _qcl = null;
        for (var _qcW in this.cupNodeArr) {
          var _qdS = this.cupNodeArr[_qcW];
          if (_qdS && _qdS.getComponent($9CupComp.CupComp).isVideo()) {
            _qcl = _qdS;
            break;
          }
        }
        if (_qcl) {
          var _qiJ = cc.instantiate($9GameManager.GameManager.getInstance().getFingerPrefab());
          if (!_qiJ) {
            return void cc.error("!!!未找到手指预制体");
          }
          this.isShowAdFinger = true;
          _qiJ.parent = this.effectMgr;
          _qiJ.name = "fingerNode";
          var _qoV = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(_qcl, this.effectMgr);
          _qiJ.setPosition(_qoV.x, _qoV.y - $9Constant.Constant.Half_BottleHeight);
        }
      } else {
        var _qto = this.uiNodeComp.btnAddBottle;
        if (_qto && _qto.getComponent($9PropComp.PropComp).show) {
          return void (this.isShowAdFinger = true);
        }
        var _qxg = cc.instantiate($9GameManager.GameManager.getInstance().getFingerPrefab());
        if (!_qxg) {
          return void cc.error('!!!未找到手指预制体');
        }
        this.isShowAdFinger = true;
        _qxg.parent = this.uiNode;
        _qxg.name = "fingerNode";
        _qoV = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(this.uiNodeComp.btnAddBottle, this.uiNode);
        _qxg.setPosition(_qoV.x, _qoV.y + 20);
      }
    }
  };
  _ctor.prototype.hideAdCupFingerTip = function () {
    var _qHV = this.effectMgr.getChildByName("fingerNode");
    _qHV && _qHV.destroy();
    var _qJY = this.uiNode.getChildByName("fingerNode");
    _qJY && _qJY.destroy();
  };
  _ctor.prototype.getPocketColorId = function () {
    if (!this.checkLockPocketLen || this.pocketColorArr.length > this.checkLockPocketLen) {
      return 0;
    }
    var _qPA = [];
    var _qQa = false;
    for (var _qQI in this.cupNodeArr) {
      var _qRA = this.cupNodeArr[_qQI];
      if (_qRA) {
        var _qTb = _qRA.getComponent($9CupComp.CupComp);
        if (_qTb) {
          if (_qTb.isLock()) {
            _qQa = true;
          } else {
            _qPA.push.apply(_qPA, _qTb.getWaterColors());
          }
        }
      }
    }
    if (!_qQa) {
      return 0;
    }
    var _qZP = $9ArrayUtils.ArrayUtils.statsCount(_qPA);
    var _rbc = 0;
    for (var _rbG = this.pocketColorArr[_rbc]; _rbG && _qZP[_rbG] < 4;) {
      _rbc++;
      _rbG = this.pocketColorArr[_rbc];
    }
    _rbG = _rbG || 0;
    console.log("彩色标签的瓶子:", _rbG);
    return _rbG;
  };
  _ctor.prototype.getPocketColorArr = function () {
    var _rik = [];
    for (var _riO = 0; _riO < this.pocketParent.children.length; _riO++) {
      var _rkz = this.pocketParent.children[_riO].getComponent($9PocketComp.PocketComp);
      _rkz && !_rkz.getIsLock() && _rik.push(_rkz.getPackColorId());
    }
    return _rik;
  };
  _ctor.prototype.onDestroy = function () {
    p0.prototype.onDestroy.call(this);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseScene.BaseScene);
exports.GameScene = exp_GameScene;