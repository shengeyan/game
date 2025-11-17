var _0x2894c;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PocketComp = undefined;
var $9AudioManager = require("AudioManager");
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePrefab = require("BasePrefab");
var $9SpineUtils = require("SpineUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9GameConfig = require("GameConfig");
var $9Constant = require("Constant");
var $9GameRes = require("GameRes");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var $9GameShareManager = require("GameShareManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_PocketComp = function (p0) {
  function _ctor() {
    var _bhD = null !== p0 && p0.apply(this, arguments) || this;
    _bhD.bgNode = null;
    _bhD.colorIdNode = null;
    _bhD.adNode = null;
    _bhD.m_IsAdLock = false;
    _bhD.m_PackColorId = 0;
    _bhD.m_orgPos = cc.v3(0, 0, 0);
    return _bhD;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initData = function (p1, p2) {
    this.m_IsAdLock = p1;
    this.m_PackColorId = p2;
    this.updateView(true);
  };
  _ctor.prototype.initNode = function () {
    this.bgNode = this.node.getChildByName('bg');
    this.colorIdNode = this.node.getChildByName("colorId");
    this.adNode = this.node.getChildByName('ad');
    this.adNode.active = false;
    this.m_orgPos = this.node.position;
    this.colorIdNode.active = false;
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_UPDATE_AD_CONVERT_SHARE, this.changeAdOrShareIcon, this);
  };
  _ctor.prototype.initBtn = function () {
    var _bHP = this;
    this.onClickForTouchEnd(this.adNode, function () {
      if (_bHP.m_IsAdLock) {
        if ($9GameShareManager.GameShareManager.getInstance().checkS2Condition()) {
          $9PlatformManager.PlatformManager.getInstance().shareAppMessageByReward(function () {
            $9GameManager.GameManager.getInstance().reportGameShare("ad_convert_share");
            $9GameShareManager.GameShareManager.getInstance().setShareSuccess();
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_UPDATE_AD_CONVERT_SHARE);
            $9ToastManager.ToastManager.getInstance().show('分享成功!!!');
            _bHP.unlockPocket();
          }, function () {
            $9ToastManager.ToastManager.getInstance().show("分享失败!!!");
          });
        } else {
          $9PlatformManager.PlatformManager.getInstance().rewardVideoAdShow(function (p1) {
            if (1 == p1) {
              $9GameManager.GameManager.getInstance().reportRewardedAdVideo(10);
              _bHP.unlockPocket();
            }
          });
        }
      }
    });
  };
  _ctor.prototype.unlockPocket = function () {
    this.setAdLock(false);
    $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UNLOCK_POCKET, this.node);
  };
  _ctor.prototype.updateView = function (p1) {
    undefined === p1 && (p1 = false);
    $9SpriteUtils.SpriteUtils.setSpriteGray(this.bgNode, this.m_IsAdLock);
    this.adNode.active = this.m_IsAdLock;
    if (this.m_PackColorId) {
      $9GameRes.GameRes.getInstance().setGameRes(this.bgNode.getComponent(cc.Sprite), "pocket/" + this.m_PackColorId + '_1');
    } else if (this.m_IsAdLock) {
      $9GameRes.GameRes.getInstance().setGameRes(this.bgNode.getComponent(cc.Sprite), "pocket/kong");
    } else {
      this.bgNode.getComponent(cc.Sprite).spriteFrame = null;
    }
    this.colorIdNode.getComponent(cc.Label).string = this.m_PackColorId.toString();
    if (p1) {
      this.bgNode.opacity = 0;
      cc.tween(this.bgNode).to(0.3, {
        opacity: 255
      }, {
        easing: "quadOut"
      }).start();
    } else {
      this.bgNode.opacity = 255;
    }
    this.node.setPosition(this.m_orgPos);
    this.changeAdOrShareIcon();
  };
  _ctor.prototype.changeAdOrShareIcon = function () {
    if (0 != this.adNode.active) {
      var _cCU = $9GameShareManager.GameShareManager.getInstance().checkS2Condition();
      this.adNode.getChildByName("share").active = _cCU;
      this.adNode.getChildByName("video").active = !_cCU;
    }
  };
  _ctor.prototype.setColor = function (p1) {
    this.m_PackColorId = p1;
    this.updateView();
  };
  _ctor.prototype.setAdLock = function (p1) {
    this.m_IsAdLock = p1;
    this.updateView();
  };
  _ctor.prototype.getIsLock = function () {
    return this.m_IsAdLock;
  };
  _ctor.prototype.getPackColorId = function () {
    return this.m_PackColorId;
  };
  _ctor.prototype.onPocketAction = function () {
    var _cQK = this;
    return new Promise(function (p1) {
      if (_cQK.m_PackColorId) {
        var _cSZ = $9Constant.Constant.GamePocketSpinePos[_cQK.m_PackColorId];
        var _cUL = $9GameManager.GameManager.getInstance().getSpinePocketNode();
        if (!_cUL) {
          cc.error("!!!未找到装袋特效节点");
          return void p1(true);
        }
        _cUL.name = 'zhuangdai';
        _cUL.parent = _cQK.node;
        _cUL.setPosition(_cSZ[0], _cSZ[1]);
        var _dbw = _cUL.getChildByName("dai_zi");
        _dbw && (_dbw.active = false);
        var _ddF = _cUL.getChildByName("bao_xing");
        if (_ddF) {
          $9SpineUtils.SpineUtils.play(_ddF, 'bao', false);
          _cQK.scheduleOnce(function () {
            _cQK.bgNode.opacity = 0;
            if (_dbw) {
              _dbw.active = true;
              $9SpineUtils.SpineUtils.setSkin(_dbw, $9Constant.Constant.GamePocketSpineSkin[_cQK.m_PackColorId]);
              $9SpineUtils.SpineUtils.playCallBack(_dbw, "zhuang", false, function () {
                cc.tween(_cQK.node).to(0.3, {
                  y: _cQK.m_orgPos.y + 1000
                }, {
                  easing: "quadIn"
                }).call(function () {
                  $9GameManager.GameManager.getInstance().destroySpinePocketNode(_cUL);
                  p1(true);
                }).start();
              });
            }
          }, 0.1);
        }
        $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.PackUp);
      } else {
        p1(true);
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePrefab.BasePrefab);
exports.PocketComp = exp_PocketComp;