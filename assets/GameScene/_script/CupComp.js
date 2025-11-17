var _0x1b5def2;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CupComp = undefined;
var $9AudioManager = require("AudioManager");
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePrefab = require("BasePrefab");
var $9ArrayUtils = require("ArrayUtils");
var $9MathUtils = require("MathUtils");
var $9NodeUtils = require("NodeUtils");
var $9SpineUtils = require("SpineUtils");
var $9GameConfig = require("GameConfig");
var $9Constant = require("Constant");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_CupComp = function (p0) {
  function _ctor() {
    var _cNm = null !== p0 && p0.apply(this, arguments) || this;
    _cNm.content = null;
    _cNm.shuiZhuNode = null;
    _cNm.shuiZhuBoby = null;
    _cNm.waterParent = null;
    _cNm.bgNode = null;
    _cNm.lightBgNode = null;
    _cNm.clockNode = null;
    _cNm.adNode = null;
    _cNm.collectedNode = null;
    _cNm.testNode = null;
    _cNm.mask = null;
    _cNm.waters = [];
    _cNm.whs = [];
    _cNm.layout = null;
    _cNm.effect = null;
    _cNm.zdEff = null;
    _cNm.sdEff = null;
    _cNm.basePos = cc.v3();
    _cNm.shadowBasePos = cc.v3();
    _cNm.pourAudioName = null;
    _cNm.m_data = null;
    _cNm.m_onClick = null;
    _cNm.m_pouring = false;
    _cNm.m_shadowNode = null;
    return _cNm;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "pouring", {
    get: function get() {
      return this.m_pouring;
    },
    set: function set(p1) {
      this.m_pouring = p1;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, 'shadowNode', {
    get: function get() {
      return this.m_shadowNode;
    },
    set: function set(p1) {
      this.m_shadowNode = p1;
      this.shadowBasePos.x = p1.x;
      this.shadowBasePos.y = p1.y;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.visibleShadowNode = function (p1) {
    if (this.m_shadowNode) {
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).to(0.1, {
        opacity: p1 ? 255 : 0
      }).start();
    }
  };
  _ctor.prototype.setSelectZIndex = function () {
    this.node.zIndex = $9Constant.Constant.ZIndexBottleSelect;
  };
  _ctor.prototype.setPourZIndex = function () {
    this.node.zIndex = $9Constant.Constant.ZIndexPourWater;
  };
  _ctor.prototype.setNormalZIndex = function () {
    this.node.zIndex = 0;
  };
  _ctor.prototype.getId = function () {
    return this.m_data && this.m_data.id;
  };
  _ctor.prototype.isLock = function () {
    return this.m_data && this.m_data.isLock;
  };
  _ctor.prototype.isVideo = function () {
    return this.m_data && this.m_data.isVideo;
  };
  _ctor.prototype.isNull = function () {
    return this.m_data && this.m_data.isNull;
  };
  _ctor.prototype.getLockNum = function () {
    return this.m_data && this.m_data.lockNums;
  };
  _ctor.prototype.setLockNum = function (p1) {
    if (this.m_data) {
      this.m_data.lockNums = p1;
      if (this.m_data.lockNums <= 0) {
        this.setUnLock();
      } else {
        this.setLock();
      }
    }
  };
  _ctor.prototype.getLockColor = function () {
    return this.m_data && this.m_data.lockColor;
  };
  _ctor.prototype.getWorldPos = function () {
    return this.m_data && this.m_data.position;
  };
  _ctor.prototype.getWaterColors = function () {
    return this.m_data && this.m_data.colors;
  };
  _ctor.prototype.getPourDir = function (p1) {
    if (p1 > this.m_data.position.x) {
      return -1;
    } else {
      return 1;
    }
  };
  _ctor.prototype.setPourAudioName = function () {
    var _edm = this.getId() || 0;
    this.pourAudioName = $9Constant.Constant.PourWaterAudios[_edm % 4];
  };
  _ctor.prototype.getPourAudioName = function () {
    return this.pourAudioName || $9GameConfig.AudioName.PourWater1;
  };
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.content = this.node.getChildByName('content');
    this.waterParent = this.content.getChildByName('water_parent');
    this.layout = this.waterParent.getChildByName('ly').getComponent(cc.Layout);
    this.bgNode = this.content.getChildByName('bg');
    this.lightBgNode = this.content.getChildByName('light_bg');
    this.clockNode = this.content.getChildByName("clock");
    this.adNode = this.content.getChildByName('ad');
    this.testNode = this.content.getChildByName("test");
    this.collectedNode = this.content.getChildByName('collected');
    this.shuiZhuNode = this.content.getChildByName("shuiZhu");
    this.shuiZhuBoby = this.shuiZhuNode.getChildByName("body");
    var _eBY = $9NodeUtils.NodeUtils.getChild('water_parent/ly', this.content);
    for (var _eDK = 1; _eDK < 5; _eDK++) {
      this.waters.push($9NodeUtils.NodeUtils.getChild("water" + _eDK, _eBY));
    }
    var _eGF = $9NodeUtils.NodeUtils.getChild("water_parent/wh", this.content);
    for (var _eIr = 1; _eIr < 5; _eIr++) {
      this.whs.push($9NodeUtils.NodeUtils.getChild('wh' + _eIr, _eGF));
    }
    this.mask = this.waterParent.getComponent(cc.Mask);
    this.effect = $9NodeUtils.NodeUtils.getChild("effect", this.layout.node);
    this.zdEff = $9NodeUtils.NodeUtils.getChild('zd', this.effect);
    this.sdEff = $9NodeUtils.NodeUtils.getChild('sd', this.effect);
  };
  _ctor.prototype.initView = function () {
    this.m_data = null;
    this.m_onClick = null;
    this.m_pouring = false;
    this.m_shadowNode = null;
    this.bgNode.active = true;
    this.lightBgNode.active = false;
    this.waterParent.active = true;
    this.clockNode.active = false;
    this.clockNode.setPosition(0, -1 * $9Constant.Constant.Half_BottleHeight);
    this.clockNode.angle = 0;
    this.clockNode.opacity = 255;
    this.adNode.active = false;
    this.collectedNode.active = false;
    this.shuiZhuNode.active = false;
    this.testNode.active = false;
    this.zdEff.active = false;
    this.sdEff.active = false;
    this.pourAudioName = null;
    this.setNormalZIndex();
    this.setPourWaterMask(false);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _fhy = this;
    this.onClickForTouchEnd(this.node, function () {
      if (_fhy.isVideo()) {
        $9PlatformManager.PlatformManager.getInstance().rewardVideoAdShow(function (p1) {
          if (1 == p1) {
            $9GameManager.GameManager.getInstance().reportRewardedAdVideo(11);
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_BOTTLE);
            _fhy.setUnVideo();
          }
        });
      } else if (_fhy.isLock()) {
        _fhy.showLockToast();
      } else {
        if (_fhy.isCollect() || 1 == _fhy.pouring) {
          return;
        }
        _fhy.m_onClick && _fhy.m_onClick(_fhy);
      }
    }, 0, false);
  };
  _ctor.prototype.showLockToast = function () {
    var _fxI = null;
    var _fyk = this.getLockNum();
    var _fyZ = this.getLockColor();
    if (_fyZ) {
      var _fAp = $9Constant.Constant.GameColorData[_fyZ].name;
      _fxI = "<b><outline color=#000000 width=2><color=#ffffff>打包<color=#ffff00>" + (_fyk = this.getLockNum()) + "</color>杯<color=#ffff00>" + _fAp + "色</color>奶茶后解锁</color></outline></b>";
    } else {
      _fxI = "<b><outline color=#000000 width=2><color=#ffffff>打包<color=#ffff00>" + _fyk + "</color>杯奶茶后解锁</color></outline></b>";
    }
    $9ToastManager.ToastManager.getInstance().showRichText(_fxI);
  };
  _ctor.prototype.initData = function (p1, p2) {
    this.initView();
    this.m_data = p1;
    this.m_onClick = p2;
    this.setVideo();
    this.setLock();
    this.setTestInfo();
    this.initWaterColor();
    this.updateWaterHeight($9Constant.Constant.WaterMaxY[this.m_data.colors.length]);
    this.showWaterItems();
    this.setPourAudioName();
    this.isCollect() && (this.collectedNode.active = true);
    this.basePos.x = this.node.position.x;
    this.basePos.y = this.node.position.y;
  };
  _ctor.prototype.setTestInfo = function () {
    var _fWf = this.testNode.getChildByName("pos");
    _fWf && (_fWf.getComponent(cc.Label).string = 'x:' + this.m_data.position.x + "\ny:" + this.m_data.position.y);
  };
  _ctor.prototype.setVideo = function () {
    this.isVideo() && (this.adNode.active = true);
  };
  _ctor.prototype.setUnVideo = function () {
    if (this.isVideo()) {
      this.adNode.active = false;
      this.m_data.isVideo = 0;
      var _geQ = $9GameManager.GameManager.getInstance().getAddBottleNode();
      if (_geQ) {
        _geQ.parent = this.node;
        _geQ.setPosition(0, -1 * $9Constant.Constant.Half_BottleHeight);
        $9SpineUtils.SpineUtils.playCallBack(_geQ, "bao", false, function () {
          $9GameManager.GameManager.getInstance().destroyAddBottleNode(_geQ);
        });
      } else {
        cc.error("!!!未找到添加瓶子特效预制体");
      }
    }
  };
  _ctor.prototype.setLock = function () {
    if (this.isLock()) {
      this.clockNode.active = true;
      this.bgNode.active = false;
      this.waterParent.active = false;
      var _grN = this.clockNode.getChildByName("num");
      var _gsX = this.clockNode.getChildByName("color");
      this.m_data.lockNums && (_grN.getComponent(cc.Label).string = this.m_data.lockNums.toString());
      if (this.m_data.lockColor) {
        var _gxb = $9Constant.Constant.GameColorData[this.m_data.lockColor].color;
        _gsX.color = cc.Color.WHITE.fromHEX(_gxb);
        _grN.color = cc.Color.WHITE;
      } else {
        _gsX.color = cc.Color.WHITE;
        _grN.color = cc.Color.BLACK;
      }
    }
  };
  _ctor.prototype.setUnLock = function () {
    var _gEj = this;
    if (this.isLock()) {
      this.bgNode.active = true;
      this.waterParent.active = true;
      this.m_data.isLock = 0;
      this.m_data.lockNums = 0;
      this.m_data.lockColor = 0;
      this.setSelectZIndex();
      cc.tween(this.clockNode).to(0.2, {
        y: this.clockNode.height / 2
      }).parallel(cc.tween().by(0.2, {
        x: 50,
        y: 50
      }), cc.tween().by(0.2, {
        angle: -30
      }), cc.tween().to(0.4, {
        opacity: 0
      })).call(function () {
        _gEj.setNormalZIndex();
        _gEj.playUnlockEffect();
        _gEj.clockNode.active = false;
      }).start();
      $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.BottleUnlock);
    }
  };
  _ctor.prototype.playUnlockEffect = function () {
    var _gUQ = $9GameManager.GameManager.getInstance().getSpineUnlockBottleNode();
    if (_gUQ) {
      _gUQ.parent = this.node;
      _gUQ.setPosition(0, -1 * $9Constant.Constant.Half_BottleHeight);
      $9SpineUtils.SpineUtils.playCallBack(_gUQ, 'guang', false, function () {
        $9GameManager.GameManager.getInstance().destroySpineUnlockBottleNode(_gUQ);
      });
    } else {
      cc.error('未找到解锁特效节点!!!');
    }
  };
  _ctor.prototype.disappearEmpty = function () {
    var _heV = this;
    if (this.isEmpty) {
      cc.Tween.stopAllByTarget(this.node);
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).to(0.2, {
        opacity: 0
      }).start();
      cc.tween(this.node).to(0.2, {
        opacity: 0
      }).call(function () {
        _heV.doDestroyShadow();
        _heV.doDestroy();
      }).start();
    }
  };
  _ctor.prototype.isEmpty = function () {
    return this.m_data.colors && 0 == this.m_data.colors.length;
  };
  _ctor.prototype.isOneWater = function () {
    return this.m_data.colors && 1 == this.m_data.colors.length;
  };
  _ctor.prototype.isFull = function () {
    return this.m_data.colors && this.m_data.colors.length == $9Constant.Constant.WaterMaxCount;
  };
  _ctor.prototype.isCollect = function () {
    var _hvV = this.getTopColorId();
    var _hwN = this.m_data.colors && this.m_data.colors.length == $9Constant.Constant.WaterMaxCount;
    var _hyQ = this.m_data.colors.every(function (p1) {
      return p1 == _hvV;
    });
    var _hBf = this.m_data.whNums <= 0;
    return _hwN && _hyQ && _hBf;
  };
  _ctor.prototype.isSameColor = function () {
    var _hEf = this.getTopColorId();
    var _hEX = this.m_data.colors && this.m_data.colors.length > 0;
    var _hGu = this.m_data.colors.every(function (p1) {
      return p1 == _hEf;
    });
    var _hIJ = this.m_data.whNums <= 0;
    return _hEX && _hGu && _hIJ;
  };
  _ctor.prototype.isCollected = function () {
    return 1 == this.collectedNode.active;
  };
  _ctor.prototype.isComplete = function () {
    return this.isEmpty() || this.isCollected() || this.isVideo();
  };
  _ctor.prototype.isUnShuffle = function () {
    return this.isEmpty() || this.isVideo() || this.isSameColor() || this.isLock() || this.isOneWater() || this.isCollect();
  };
  _ctor.prototype.isPocketRule = function () {
    return this.isEmpty() || this.isCollected() || this.isVideo() || this.isLock();
  };
  _ctor.prototype.getTopColorId = function () {
    return this.m_data.colors && this.m_data.colors[this.m_data.colors.length - 1];
  };
  _ctor.prototype.isWhtLayer = function (p1) {
    return !(this.m_data.whNums <= 0 || this.isEmpty() || this.isOneWater()) && this.m_data.whNums && p1 < this.m_data.whNums;
  };
  _ctor.prototype.removeTopWaterImmediately = function (p1) {
    if (this.m_data && this.m_data.colors) {
      var _ieG = this.m_data.colors.length;
      var _ifF = Math.min(p1, _ieG);
      this.m_data.colors && _ifF > 0 && this.m_data.colors.splice(-_ifF);
      this.initWaterColor();
      this.showWaterItems();
      this.updateWaterHeight($9Constant.Constant.WaterMaxY[this.m_data.colors.length]);
    }
  };
  _ctor.prototype.waterOut = function (p1) {
    var _imF = this;
    return new Promise(function (p2) {
      var _iof = p1.color;
      var _ioU = p1.num;
      var _ipH = p1.dir;
      var _iqu = p1.pos;
      var _irh = p1.callback;
      _imF.setPourWaterMask(true);
      _imF.stopShake();
      _imF.lightBgNode.active = false;
      _imF.shuiZhuNode.active = false;
      _imF.node.scaleX = _ipH;
      _imF.bgNode.scaleX = _ipH;
      _imF.whs[0].parent.scaleX = _ipH;
      var _ixS = _imF.m_data.colors.length;
      var _iyW = _ixS - _ioU;
      var _izR = $9Constant.Constant.BottleAngles[_iyW];
      var _iBh = [78, 66, 54, 42, 30][_ixS - 1];
      var _iCq = _imF.calculateTriangleSides(_iBh);
      var _iDH = cc.v3(_iqu.x + _iCq.opposite * _ipH, _iqu.y + 150);
      var _iFz = 1 == _ioU ? 0.2 : 0.17 * _ioU;
      var _iGM = {
        angle: 0
      };
      var _iHQ = $9MathUtils.MathUtils.getDistance(_iqu, _iDH) / 1200;
      _imF.visibleShadowNode(false);
      $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.BottleMove);
      _imF.moveTo(_iDH, _iHQ);
      cc.tween(_iGM).to(_iHQ, {
        angle: _iBh
      }, {
        onUpdate: function onUpdate() {
          _imF.rotateTo(_iGM.angle);
        }
      }).call(function () {
        _irh && _irh();
        cc.tween(_iGM).to(_iFz, {
          angle: _izR
        }, {
          onUpdate: function onUpdate() {
            _imF.rotateTo(_iGM.angle);
            var _iVy = _imF.calculateTriangleSides(_iGM.angle);
            var _iXb = cc.v3(_iqu.x + _iVy.opposite * _ipH, _iqu.y + 150);
            _imF.node.position = _iXb;
            _imF.showShuiZhu(_iof, _imF.content.angle, _iyW * $9Constant.Constant.GridHeight);
          }
        }).call(function () {
          _imF.shuiZhuNode.active = false;
          for (var _jef = 0; _jef < _ioU; _jef++) {
            _imF.m_data.colors.pop();
          }
          _imF.showWaterItems();
        }).delay(0.1).call(function () {
          return cc__awaiter(_imF, undefined, undefined, function () {
            var _jjI = this;
            return cc__generator(this, function (p3) {
              switch (p3.label) {
                case 0:
                  cc.tween(_iGM).to(_iHQ, {
                    angle: 0
                  }, {
                    onUpdate: function onUpdate() {
                      _jjI.rotateTo(_iGM.angle);
                    }
                  }).call(function () {
                    _jjI.updateWaterHeight($9Constant.Constant.WaterMaxY[_jjI.m_data.colors.length]);
                  }).start();
                  this.doUnShadowSelect();
                  return [4, this.moveBack(0.1 + _iHQ)];
                case 1:
                  p3.sent();
                  this.initWaterColor();
                  this.node.position = this.basePos;
                  this.node.scaleX = 1;
                  this.bgNode.scaleX = 1;
                  this.whs[0].parent.scaleX = 1;
                  this.setNormalZIndex();
                  this.setPourWaterMask(false);
                  p2(true);
                  return [2];
              }
            });
          });
        }).start();
      }).start();
    });
  };
  _ctor.prototype.getLayerPourWater = function () {
    var _jJr = this.getTopColorId();
    var _jKj = 0;
    for (var _jKN = this.m_data.colors.length - 1; _jKN >= 0 && this.m_data.colors[_jKN] == _jJr && !this.isWhtLayer(_jKN); _jKN--) {
      _jKj++;
    }
    return _jKj;
  };
  _ctor.prototype.getLayerAddWater = function () {
    var _jQf = this.m_data.colors && this.m_data.colors.length;
    return $9Constant.Constant.WaterMaxCount - _jQf;
  };
  _ctor.prototype.addWaterImmediately = function (p1, p2) {
    undefined === p2 && (p2 = 1);
    if (this.m_data && this.m_data.colors) {
      for (var _jWo = 0; _jWo < p2; _jWo++) {
        this.m_data.colors && this.m_data.colors.push(p1);
      }
      this.initWaterColor();
      this.showWaterItems();
      this.updateWaterHeight($9Constant.Constant.WaterMaxY[this.m_data.colors.length]);
    }
  };
  _ctor.prototype.doSelect = function () {
    var _kdg = this;
    cc.Tween.stopAllByTarget(this.node);
    cc.tween(this.node).by(0.2, {
      y: 20
    }).start();
    this.zdEff.active = true;
    $9SpineUtils.SpineUtils.playCallBack(this.zdEff, "huang", false, function () {
      _kdg.zdEff.active = false;
    });
    $9PlatformManager.PlatformManager.getInstance().vibrateShort();
    $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.BottleUp);
    this.lightBgNode.active = true;
    this.setSelectZIndex();
    this.doShadowSelect();
  };
  _ctor.prototype.stopShake = function () {
    $9SpineUtils.SpineUtils.clearTracks(this.zdEff);
    this.zdEff.active = false;
  };
  _ctor.prototype.doShadowSelect = function () {
    if (this.m_shadowNode) {
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).set({
        opacity: 180
      }).to(0.08, {
        x: this.shadowBasePos.x + 60,
        y: this.shadowBasePos.y
      }).start();
    }
  };
  _ctor.prototype.doUnSelect = function () {
    cc.Tween.stopAllByTarget(this.node);
    cc.tween(this.node).to(0.2, {
      y: this.basePos.y
    }).start();
    $9PlatformManager.PlatformManager.getInstance().vibrateShort();
    $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.BottleUp);
    this.lightBgNode.active = false;
    this.setNormalZIndex();
    this.doUnShadowSelect();
  };
  _ctor.prototype.doUnShadowSelect = function () {
    var _kGm = this;
    if (this.m_shadowNode) {
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).set({
        opacity: 255
      }).to(0.2, {
        x: this.shadowBasePos.x,
        y: this.shadowBasePos.y
      }).call(function () {
        _kGm.visibleShadowNode(true);
      }).start();
    }
  };
  _ctor.prototype.doShuffle = function () {
    cc.Tween.stopAllByTarget(this.node);
    cc.tween(this.node).by(0.2, {
      y: 10
    }, {
      easing: 'sineOut'
    }).by(0.2, {
      y: -10
    }, {
      easing: 'sineIn'
    }).delay(0.2).union().repeatForever().start();
    this.doShadowShuffle();
  };
  _ctor.prototype.doShadowShuffle = function () {
    if (this.m_shadowNode) {
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).by(0.2, {
        x: 60
      }, {
        easing: "sineOut"
      }).by(0.2, {
        x: -60
      }, {
        easing: 'sineIn'
      }).delay(0.2).union().repeatForever().start();
    }
  };
  _ctor.prototype.doUnShuffle = function () {
    cc.Tween.stopAllByTarget(this.node);
    cc.tween(this.node).to(0.2, {
      y: this.basePos.y
    }).start();
    this.doShadowUnShuffle();
  };
  _ctor.prototype.doShadowUnShuffle = function () {
    if (this.m_shadowNode) {
      cc.Tween.stopAllByTarget(this.m_shadowNode);
      cc.tween(this.m_shadowNode).to(0.2, {
        y: this.shadowBasePos.y
      }).start();
    }
  };
  _ctor.prototype.doCollected = function () {
    var _llF = this;
    return new Promise(function (p1) {
      _llF.collectedNode.active = true;
      $9PlatformManager.PlatformManager.getInstance().vibrateShort();
      $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.BottleCollected);
      var _lrb = $9GameManager.GameManager.getInstance().getCollectionNode();
      if (_lrb) {
        _lrb.parent = _llF.node;
        _lrb.setPosition(0, -1 * $9Constant.Constant.Half_BottleHeight);
        $9SpineUtils.SpineUtils.playCallBack(_lrb, 'guang', false, function () {
          $9GameManager.GameManager.getInstance().destroyCollectionNode(_lrb);
          setTimeout(function () {
            p1(true);
          }, 200);
        });
      }
    });
  };
  _ctor.prototype.resetData = function () {
    if (this.m_data) {
      this.m_data.colors = [];
      this.m_data.whNums = 0;
      this.m_data.isVideo = 0;
      this.m_data.isLock = 0;
      this.m_data.lockColor = 0;
      this.m_data.lockNums = 0;
      this.m_data.isNull = 1;
    }
  };
  _ctor.prototype.doDestroy = function () {
    this.resetData();
    $9GameManager.GameManager.getInstance().destroyCupNode(this.node);
  };
  _ctor.prototype.doDestroyShadow = function () {
    this.m_shadowNode && $9GameManager.GameManager.getInstance().destroyShadowNode(this.m_shadowNode);
  };
  _ctor.prototype.setShuiZhuAnim = function () {};
  _ctor.prototype.showShuiZhu = function (p1, p2) {
    this.shuiZhuNode.angle = -p2;
    if (!this.shuiZhuNode.active) {
      this.shuiZhuNode.children.forEach(function (p3) {
        p3.color = cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[p1].color);
      });
      this.shuiZhuNode.active = true;
      this.shuiZhuBoby.height = 0;
      cc.Tween.stopAllByTarget(this.shuiZhuBoby);
      cc.tween(this.shuiZhuBoby).to(0.1, {
        height: 350
      }).start();
    }
  };
  _ctor.prototype.rotateTo = function (p1) {
    this.content.angle = p1;
    var _mbg = 0;
    var _mbF = 4 * $9Constant.Constant.GridHeight + 20;
    var _mcP = _mbF / 4 - 3;
    var _mdE = _mbF / 3 - 6;
    var _met = _mbF / 2 - 9;
    var _mfi = _mbF / 2 + 60;
    p1 >= $9Constant.Constant.BottleAngles[3] && (this.waters[3].active = false);
    p1 >= $9Constant.Constant.BottleAngles[2] && (this.waters[2].active = false);
    p1 >= $9Constant.Constant.BottleAngles[1] && (this.waters[1].active = false);
    p1 < 30 && (_mbg = $9Constant.Constant.GridHeight + 4 * cc.misc.clamp01(p1 / 15));
    for (var _mnq = 3; _mnq >= 0; _mnq--) {
      var _mow = 0;
      var _moX = 0;
      var _mpy = this.waters[_mnq];
      _mpy.skewY = cc.misc.clampf(-p1, -86, 0);
      if (_mpy.active) {
        if (p1 <= 30) {
          _mpy.height = _mbg;
        } else if (p1 <= $9Constant.Constant.BottleAngles[3]) {
          _moX = (_mow = $9Constant.Constant.BottleAngles[3]) - $9Constant.Constant.BottleAngles[4];
          _mpy.height = 3 == _mnq ? _mcP * cc.misc.clamp01((_mow - p1) / _moX) : cc.misc.lerp(_mcP, _mdE, cc.misc.clamp01((p1 - $9Constant.Constant.BottleAngles[4]) / _moX));
        } else if (p1 <= $9Constant.Constant.BottleAngles[2]) {
          _moX = (_mow = $9Constant.Constant.BottleAngles[2]) - $9Constant.Constant.BottleAngles[3];
          _mpy.height = 2 == _mnq ? _mdE * cc.misc.clamp01((_mow - p1) / _moX) : cc.misc.lerp(_mdE, _met, cc.misc.clamp01((p1 - $9Constant.Constant.BottleAngles[3]) / _moX));
        } else if (p1 <= $9Constant.Constant.BottleAngles[1]) {
          _moX = (_mow = $9Constant.Constant.BottleAngles[1]) - $9Constant.Constant.BottleAngles[2];
          _mpy.height = 1 == _mnq ? _met * cc.misc.clamp01((_mow - p1) / _moX) : cc.misc.lerp(_met, _mfi, cc.misc.clamp01((p1 - $9Constant.Constant.BottleAngles[2]) / _moX));
        } else {
          _moX = (_mow = $9Constant.Constant.BottleAngles[0]) - $9Constant.Constant.BottleAngles[1];
          _mpy.height = _mfi * cc.misc.clamp01((_mow - p1) / _moX);
          _mpy.x = 84 < p1 ? (p1 - 84) / 5.5 * -40 : 0;
        }
      }
    }
  };
  _ctor.prototype.shuffleWater = function () {
    if (!this.isUnShuffle()) {
      var _mZJ = this;
      cc.tween(_mZJ.node).delay(0.02).call(function () {
        var _nbB;
        if (2 === _mZJ.m_data.colors.length) {
          _nbB = [_mZJ.m_data.colors[1], _mZJ.m_data.colors[0]];
          _mZJ.m_data.colors[0] = _nbB[0];
          _mZJ.m_data.colors[1] = _nbB[1];
        } else {
          _mZJ.m_data.colors = $9ArrayUtils.ArrayUtils.shuffleArray(_mZJ.m_data.colors);
        }
        _mZJ.initWaterColor();
        _mZJ.showWaterItems();
      }).union().repeat(20).call(function () {
        var _nlG = _mZJ.m_data.colors[_mZJ.m_data.colors.length - 1];
        _mZJ.m_data.colors = $9ArrayUtils.ArrayUtils.shuffleArray(_mZJ.m_data.colors);
        var _nph = _mZJ.m_data.colors.findIndex(function (p1) {
          return p1 !== _nlG;
        });
        if (-1 !== _nph) {
          var _nsC = _mZJ.m_data.colors.splice(_nph, 1)[0];
          _mZJ.m_data.colors.push(_nsC);
        }
        _mZJ.initWaterColor();
        _mZJ.showWaterItems();
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_SHUFFLE_WATER, true);
      }).start();
    }
  };
  _ctor.prototype.calculateTriangleSides = function (p1) {
    var _nAP = $9MathUtils.MathUtils.calculateTriangleSides(p1, 20, false).adjacent;
    return {
      angle: p1,
      opposite: $9MathUtils.MathUtils.calculateRightTriangleSides(p1, _nAP).opposite,
      adjacent: 0
    };
  };
  _ctor.prototype.moveTo = function (p1, p2, p3, p4, p5) {
    var _nHX = this;
    undefined === p4 && (p4 = false);
    return new Promise(function (p6) {
      var _nKz = 0;
      if (!p2) {
        _nKz = p1.sub(_nHX.node.position).mag();
        p2 = _nKz / 1600;
      }
      p3 && (p2 -= 0);
      p2 = cc.misc.clampf(p2, 0.1, 5);
      cc.Tween.stopAllByTarget(_nHX.node);
      var _nQC = cc.tween(_nHX.node);
      if (p4) {
        _nQC.to(p2, {
          position: p1
        }, {
          easing: "sineOut"
        });
      } else {
        _nQC.to(p2, {
          position: p1
        });
      }
      _nQC.call(function () {
        p5 && p5();
        p6(true);
      }).start();
    });
  };
  _ctor.prototype.showWaterItems = function () {
    for (var _oao = 0; _oao < 4; _oao++) {
      this.waters[_oao].active = _oao < this.m_data.colors.length;
    }
    this.layout.updateLayout();
  };
  _ctor.prototype.updateWaterHeight = function (p1) {
    this.waters.forEach(function (p2, p3) {
      p2.position = cc.v3();
      var _oha = cc.misc.clampf(p1 - $9Constant.Constant.WaterMaxY[p3], 0, 0 == p3 ? $9Constant.Constant.GridOneHeight : $9Constant.Constant.GridHeight);
      p2.height = _oha;
      p2.active = 0 < _oha;
    });
    this.layout.updateLayout();
  };
  _ctor.prototype.initWaterColor = function () {
    var _onZ = this;
    this.whs.forEach(function (p1) {
      p1.active = false;
    });
    var _oqn = false;
    var _oqQ = this.m_data.whNums;
    this.m_data.whNums = Math.min(this.m_data.whNums, this.m_data.colors.length - 1);
    var _otq = -1;
    if (_oqQ > 0 && this.m_data.whNums < _oqQ) {
      _otq = this.m_data.whNums;
      $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_WATER, {
        cupNode: this.node,
        drakNum: _otq
      });
    }
    var _ozm = function _0x4f6e3a(p1) {
      var _oAq = _pfW.m_data.colors[p1];
      0 < p1 && _pfW.m_data.colors[p1 - 1];
      !_oqn && p1 < _pfW.m_data.whNums && (_oqn = true);
      var _oEo = [cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[_oAq].color), cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[_oAq].color_top)];
      var _oHM = _pfW.waters[p1];
      if (!_oHM) {
        console.error("[BottleItem] Missing water node at index " + p1);
        return "continue";
      }
      _oHM.children.forEach(function (p2) {
        var _oMM = p2.name;
        if (_oqn) {
          p2.color = cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[0].color);
          _onZ.whs[p1].active = true;
        } else {
          var _oRr = function _0x242df6() {
            if ("top" === _oMM) {
              p2.color = _oEo[1];
            } else if ("num" == _oMM) {
              p2.getComponent(cc.Label).string = _oAq.toString();
            } else {
              p2.color = _oEo[0];
            }
          };
          if (p1 === _otq) {
            p2.color = cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[0].color);
            cc.tween(p2).to(0.2, {
              color: "top" === _oMM ? _oEo[1] : _oEo[0]
            }).call(_oRr).start();
          } else {
            _oRr();
          }
        }
      });
    };
    var _pfW = this;
    for (var _pgD = this.m_data.colors.length - 1; _pgD >= 0; _pgD--) {
      _ozm(_pgD);
    }
    var _piV = this.m_data.colors[this.m_data.colors.length - 1];
    _piV && (this.zdEff.color = cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[_piV].color_top));
  };
  _ctor.prototype.moveBack = function (p1) {
    undefined === p1 && (p1 = 0);
    return cc__awaiter(this, undefined, Promise, function () {
      return cc__generator(this, function (p2) {
        switch (p2.label) {
          case 0:
            return [4, this.moveTo(this.basePos, p1, 0, true)];
          case 1:
            p2.sent();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.waterIn = function (p1, p2, p3) {
    var _pxt = this;
    var _pxV = this;
    _pxV.setPourZIndex();
    _pxV.setPourWaterMask(true);
    return new Promise(function (p4) {
      var _pAQ = _pxV.m_data.colors.length;
      for (var _pBZ = 0; _pBZ < p2 && _pxV.m_data.colors.length < 5; _pBZ++) {
        _pxV.m_data.colors.push(p1);
      }
      _pxV.initWaterColor();
      _pxV.updateWaterHeight($9Constant.Constant.WaterMaxY[_pAQ]);
      var _pHr = 0.2 * p2;
      var _pIg = {
        height: $9Constant.Constant.WaterMaxY[_pAQ]
      };
      cc.tween(_pIg).delay(0.1).call(function () {
        $9AudioManager.AudioManager.getInstance().playSound(_pxt.getPourAudioName());
      }).to(_pHr, {
        height: $9Constant.Constant.WaterMaxY[_pxV.m_data.colors.length]
      }, {
        onUpdate: function onUpdate() {
          var _pPW = [];
          if (!_pxV.sdEff.active) {
            _pPW = [cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[p1].color), cc.Color.WHITE.fromHEX($9Constant.Constant.GameColorData[p1].color_top)];
            _pxV.sdEff.color = _pPW[1];
            _pxV.sdEff.active = true;
          }
          _pxV.updateWaterHeight(_pIg.height);
        }
      }).call(function () {
        _pxV.sdEff.active = false;
      }).delay(0.1).call(function () {
        $9AudioManager.AudioManager.getInstance().stopByName(_pxt.getPourAudioName());
        _pxV.setNormalZIndex();
        _pxV.initWaterColor();
        _pxV.updateWaterHeight($9Constant.Constant.WaterMaxY[_pxV.m_data.colors.length]);
        _pxV.setPourWaterMask(false);
        p3 && p3();
        p4(true);
      }).start();
    });
  };
  _ctor.prototype.setPourWaterMask = function (p1) {
    var _qjG = this.waters[0];
    if (_qjG) {
      var _qkR = _qjG.getChildByName("rect");
      _qkR && (_qkR.height = p1 ? 500 : $9Constant.Constant.GridOneHeight);
    }
    this.mask.enabled = p1;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePrefab.BasePrefab);
exports.CupComp = exp_CupComp;