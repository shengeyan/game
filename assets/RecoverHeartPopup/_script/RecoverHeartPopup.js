var _0x9eb;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RecoverHeartPopup = undefined;
var $9EventManager = require("EventManager");
var $9PopupManager = require("PopupManager");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9RandomUtils = require("RandomUtils");
var $9UIConfig = require("UIConfig");
var $9Constant = require("Constant");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_RecoverHeartPopup = function (p0) {
  function _ctor() {
    var _biR = null !== p0 && p0.apply(this, arguments) || this;
    _biR.content = null;
    _biR.centerLight = null;
    _biR.bottomLight = null;
    _biR.btnAddFull = null;
    _biR.btnInfiniteVideo = null;
    _biR.infinityVideoNum = null;
    _biR.btnClose = null;
    return _biR;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.content = $9NodeUtils.NodeUtils.getChild('content', this.node);
    this.centerLight = $9NodeUtils.NodeUtils.getChild("center/light", this.content);
    this.bottomLight = $9NodeUtils.NodeUtils.getChild("bottom/light", this.content);
    this.btnAddFull = $9NodeUtils.NodeUtils.getChild('center/btnAddFull', this.content);
    this.btnInfiniteVideo = $9NodeUtils.NodeUtils.getChild("bottom/btnVideo", this.content);
    this.infinityVideoNum = $9NodeUtils.NodeUtils.getChild("num", this.btnInfiniteVideo).getComponent(cc.Label);
    this.btnClose = $9NodeUtils.NodeUtils.getChild("btnClose", this.content);
    $9ActionUtils.ActionUtils.rotationForever(this.centerLight);
    $9ActionUtils.ActionUtils.rotationForever(this.bottomLight);
  };
  _ctor.prototype.setInfinityVideoNum = function () {
    this.infinityVideoNum.string = $9GameUser.GameUser.getInstance().heartInfiniteVideoCount + '/3';
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.setInfinityVideoNum();
  };
  _ctor.prototype.initBtn = function () {
    var _bPE = this;
    this.onClickForTouchEnd(this.btnAddFull, function () {
      if ($9GameUser.GameUser.getInstance().heart > $9Constant.Constant.MaxHeart) {
        $9ToastManager.ToastManager.getInstance().show("体力已满!!!");
      } else {
        $9PlatformManager.PlatformManager.getInstance().rewardVideoAdShow(function (p1) {
          if (1 == p1) {
            $9GameManager.GameManager.getInstance().reportRewardedAdVideo(12);
            $9GameData.GameData.setFullHeart();
            $9PopupManager.PopupManager.getInstance().showAtOnce({
              info: $9UIConfig.PopupConfig.GetHeartPopup
            }, {
              type: 1
            });
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART);
            _bPE.hide();
          }
        });
      }
    });
    this.onClickForTouchEnd(this.btnInfiniteVideo, function () {
      $9PlatformManager.PlatformManager.getInstance().rewardVideoAdShow(function (p1) {
        if (1 == p1) {
          $9GameManager.GameManager.getInstance().reportRewardedAdVideo(13);
          $9GameUser.GameUser.getInstance().heartInfiniteVideoCount++;
          if ($9GameUser.GameUser.getInstance().heartInfiniteVideoCount >= 3) {
            $9GameUser.GameUser.getInstance().heartInfiniteVideoCount = 0;
            _bPE.setInfinityVideoNum();
            var _cqW = 60 * $9RandomUtils.RandomUtils.randInt($9Constant.Constant.HeartInfiniteTime[0], $9Constant.Constant.HeartInfiniteTime[1]);
            $9GameData.GameData.setInfiniteHeart(_cqW);
            $9PopupManager.PopupManager.getInstance().showAtOnce({
              info: $9UIConfig.PopupConfig.GetHeartPopup
            }, {
              type: 2,
              time: _cqW
            });
            $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_UPDATE_HEART);
            _bPE.hide();
          } else {
            _bPE.setInfinityVideoNum();
          }
        }
      });
    });
    this.onClickForTouchEnd(this.btnClose, function () {
      _bPE.hide();
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.RecoverHeartPopup = exp_RecoverHeartPopup;