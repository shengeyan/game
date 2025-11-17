var _0x1833d;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.FeedbackPopup = undefined;
var $9SysEvent = require("SysEvent");
var $9ToastManager = require("ToastManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9NodeUtils = require("NodeUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9TimeUtils = require("TimeUtils");
var $9GameUser = require("GameUser");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_FeedbackPopup = function (p0) {
  function _ctor() {
    var _baC = null !== p0 && p0.apply(this, arguments) || this;
    _baC.editBox = null;
    _baC.btnClose = null;
    _baC.btnSubmit = null;
    _baC.wordsNumLabel = null;
    _baC.type = 0;
    _baC.feedbackArr = [];
    return _baC;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.editBox = $9NodeUtils.NodeUtils.getChild('content/center/EditBox', this.node).getComponent(cc.EditBox);
    this.wordsNumLabel = $9NodeUtils.NodeUtils.getChild("content/center/wordsNumLabel", this.node).getComponent(cc.Label);
    this.btnClose = $9NodeUtils.NodeUtils.getChild("content/btnClose", this.node);
    this.btnSubmit = $9NodeUtils.NodeUtils.getChild("content/btnSubmit", this.node);
  };
  _ctor.prototype.initEvent = function () {
    this.editBox.node.on('editing-did-ended', this.setEditBoxTextNum, this);
  };
  _ctor.prototype.setEditBoxTextNum = function () {
    var _bxk = this.editBox.textLabel.string;
    this.wordsNumLabel.string = _bxk.length + "/200";
  };
  _ctor.prototype.onToggle = function (p1, p2) {
    this.type = Number(p2);
  };
  _ctor.prototype.initBtn = function () {
    var _bCG = this;
    _bCG.onClickForTouchEnd(_bCG.btnClose, function () {
      _bCG.hide();
    });
    this.schedule(function () {
      var _bFT = $9GameUser.GameUser.getInstance().feedbackSubmitTime;
      var _bHs = $9TimeUtils.TimeUtils.getTime();
      var _bIv = 60 - Math.floor((_bHs - _bFT) / 1000);
      var _bJQ = _bIv > 0 ? '(' + _bIv + ')' : '';
      $9NodeUtils.NodeUtils.getChild("label", _bCG.btnSubmit).getComponent(cc.Label).string = "提 交" + _bJQ;
      $9SpriteUtils.SpriteUtils.setGrayMaterial(_bCG.btnSubmit.getComponent(cc.Sprite), _bIv > 0);
    }, 1);
    _bCG.onClickForTouchEnd(_bCG.btnSubmit, function () {
      var _bRc = $9GameUser.GameUser.getInstance().feedbackSubmitTime;
      var _bSB = $9TimeUtils.TimeUtils.getTime();
      var _bTE = _bCG.editBox.textLabel.string;
      if (_bTE.length < 10) {
        $9ToastManager.ToastManager.getInstance().show("再多写几个字吧，凑够10个");
      } else if (_bSB - _bRc < 60000) {
        $9ToastManager.ToastManager.getInstance().show('您提交行为太频繁了，请稍后提交');
      } else if (_bCG.feedbackArr.indexOf(_bTE) >= 0) {
        $9ToastManager.ToastManager.getInstance().show("不能提交重复的内容");
      } else {
        $9GameUser.GameUser.getInstance().feedbackSubmitTime = _bSB;
        $9PlatformManager.PlatformManager.getInstance().sendEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_FEEDBACK, {
          type: _bCG.type,
          feedback: _bTE
        });
        _bCG.feedbackArr.push(_bTE);
        $9ToastManager.ToastManager.getInstance().show('谢谢您的反馈~我们一定认真对待您的问题和建议！');
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.FeedbackPopup = exp_FeedbackPopup;