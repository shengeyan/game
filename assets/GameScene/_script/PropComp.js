var _0x337aa;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PropComp = undefined;
var $9EventManager = require("EventManager");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePrefab = require("BasePrefab");
var $9NodeUtils = require("NodeUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9Constant = require("Constant");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var $9GameShareManager = require("GameShareManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_PropComp = function (p0) {
  function _ctor() {
    var _bgq = null !== p0 && p0.apply(this, arguments) || this;
    _bgq.bgNode = null;
    _bgq.iconNode = null;
    _bgq.nameNode = null;
    _bgq.btnAddNode = null;
    _bgq.numNode = null;
    _bgq.propType = $9GameEmun.GameProp.Shuffle;
    _bgq.propNum = 0;
    _bgq.isShow = false;
    return _bgq;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "show", {
    get: function get() {
      return this.isShow;
    },
    set: function set(p1) {
      this.isShow = p1;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.bgNode = $9NodeUtils.NodeUtils.getChild('bg', this.node);
    this.iconNode = $9NodeUtils.NodeUtils.getChild("icon", this.node);
    this.nameNode = $9NodeUtils.NodeUtils.getChild("name", this.node);
    this.btnAddNode = $9NodeUtils.NodeUtils.getChild("btnAdd", this.node);
    this.numNode = $9NodeUtils.NodeUtils.getChild("num", this.node);
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_PROP, this.updateView, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_UPDATE_AD_CONVERT_SHARE, this.updateView, this);
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_NEXT_LEVEL, this.updateView, this);
  };
  _ctor.prototype.initBtn = function () {
    var _bMi = this;
    this.onClickForTouchEnd(this.node, function () {
      if (!_bMi.show) {
        if (_bMi.propNum > 0) {
          $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_USE_PROP, _bMi.propType);
        } else if ($9GameShareManager.GameShareManager.getInstance().checkS2Condition()) {
          $9PlatformManager.PlatformManager.getInstance().shareAppMessageByReward(function () {
            $9GameManager.GameManager.getInstance().reportGameShare("ad_convert_share");
            $9GameShareManager.GameShareManager.getInstance().setShareSuccess();
            $9GameUser.GameUser.getInstance().setPropNum(_bMi.propType, $9GameUser.GameUser.getInstance().getPropNum(_bMi.propType) + 1);
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_UPDATE_AD_CONVERT_SHARE);
            $9ToastManager.ToastManager.getInstance().show("分享成功!!!");
          }, function () {
            $9ToastManager.ToastManager.getInstance().show("分享失败!!!");
          });
        } else {
          $9PlatformManager.PlatformManager.getInstance().rewardVideoAdShow(function (p1) {
            if (1 == p1) {
              $9GameManager.GameManager.getInstance().reportRewardedAdVideo(_bMi.propType);
              $9GameUser.GameUser.getInstance().setPropNum(_bMi.propType, $9GameUser.GameUser.getInstance().getPropNum(_bMi.propType) + 1);
              _bMi.updateView();
            }
          });
        }
      }
    });
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.initView();
  };
  _ctor.prototype.initView = function () {
    var _ctq = $9Constant.Constant.PropAttr[this.propType];
    _ctq && (this.nameNode.getComponent(cc.Label).string = _ctq.name);
    this.updateView();
  };
  _ctor.prototype.updateView = function () {
    var _cxO = $9GameUser.GameUser.getInstance().getPropNum(this.propType);
    this.btnAddNode.active = 0 == _cxO;
    this.numNode.active = _cxO > 0;
    this.numNode.getComponentInChildren(cc.Label).string = _cxO.toString();
    this.propNum = _cxO;
    this.changeAdOrShareIcon();
  };
  _ctor.prototype.changeAdOrShareIcon = function () {
    if (0 != this.btnAddNode.active) {
      var _cGd = $9GameShareManager.GameShareManager.getInstance().checkS2Condition();
      this.btnAddNode.getChildByName('share').active = _cGd;
      this.btnAddNode.getChildByName("video").active = !_cGd;
    }
  };
  _ctor.prototype.setGray = function (p1) {
    if (this.show != p1) {
      this.show = p1;
      for (var _cNf = 0; _cNf < this.node.children.length; _cNf++) {
        var _cOK = this.node.children[_cNf].getComponent(cc.Sprite);
        _cOK && $9SpriteUtils.SpriteUtils.setGrayMaterial(_cOK, p1);
      }
      this.bgNode.opacity = p1 ? 127.5 : 255;
      this.iconNode.opacity = p1 ? 127.5 : 255;
    }
  };
  cc__decorate([ccp_property({
    type: cc.Enum($9GameEmun.GameProp),
    tooltip: "道具类型"
  })], _ctor.prototype, "propType", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePrefab.BasePrefab);
exports.PropComp = exp_PropComp;