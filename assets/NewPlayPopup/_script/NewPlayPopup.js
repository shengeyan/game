var _0x11379a2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NewPlayPopup = undefined;
var $9AudioManager = require("AudioManager");
var $9BasePopup = require("BasePopup");
var $9ArrayUtils = require("ArrayUtils");
var $9NodeUtils = require("NodeUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9Constant = require("Constant");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_NewPlayPopup = function (p0) {
  function _ctor() {
    var _baB = null !== p0 && p0.apply(this, arguments) || this;
    _baB.backgroundNode = null;
    _baB.contentNode = null;
    _baB.lightNode = null;
    _baB.unLockNode = null;
    _baB.descLabel = null;
    return _baB;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
  };
  _ctor.prototype.initNode = function () {
    var _bmI = this;
    this.backgroundNode = this.node.getChildByName("background");
    this.contentNode = this.node.getChildByName('content');
    this.lightNode = $9NodeUtils.NodeUtils.getChild("center/light", this.contentNode);
    this.unLockNode = $9NodeUtils.NodeUtils.getChild('center/unlock', this.contentNode);
    this.descLabel = $9NodeUtils.NodeUtils.getChild('desc/label', this.contentNode).getComponent(cc.Label);
    cc.tween(this.lightNode).by(0.5, {
      angle: 45
    }).union().repeatForever().start();
    this.unLockNode.scale = 0;
    cc.tween(this.unLockNode).delay(0.2).to(0.3, {
      scale: 0.8
    }, {
      easing: "backOut"
    }).delay(0.2).call(function () {
      _bmI.initBtn();
    }).start();
    $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.PackUp);
  };
  _ctor.prototype.init = function (p1) {
    if (p1 && !$9ArrayUtils.ArrayUtils.isEmptyObject(p1)) {
      var _bFJ = p1.key;
      if (_bFJ && $9Constant.Constant.NewPlayUnlockLevel[_bFJ]) {
        this.descLabel.string = $9Constant.Constant.NewPlayUnlockLevel[_bFJ].desc;
        $9SpriteUtils.SpriteUtils.setBundleSprite(this.unLockNode, $9UIConfig.BundleName.NewPlayPopup, "Res/img_00" + _bFJ + "@2x");
      }
    }
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bOE = this;
    this.onClickForTouchEnd(this.backgroundNode, function () {
      _bOE.hide();
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.NewPlayPopup = exp_NewPlayPopup;