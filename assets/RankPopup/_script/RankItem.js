var _0x2d8e;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RankItem = undefined;
var $9ImageManager = require("ImageManager");
var $9BaseComponent = require("BaseComponent");
var $9NodeUtils = require("NodeUtils");
var $9SpriteUtils = require("SpriteUtils");
var $9UIConfig = require("UIConfig");
var $9GameEmun = require("GameEmun");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_RankItem = function (p0) {
  function _ctor() {
    var _XK = null !== p0 && p0.apply(this, arguments) || this;
    _XK.defaultAvatar = null;
    _XK.rank1 = null;
    _XK.rank2 = null;
    _XK.rank3 = null;
    _XK.nameLabel = null;
    _XK.avatarBg = null;
    _XK.avatarNode = null;
    _XK.passLevelNum = null;
    _XK.province = null;
    return _XK;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.load = function () {
    p0.prototype.load.call(this);
    this.initNode();
  };
  _ctor.prototype.initNode = function () {
    this.rank1 = $9NodeUtils.NodeUtils.getChild("rank1", this.node);
    this.rank2 = $9NodeUtils.NodeUtils.getChild("rank2", this.node);
    this.rank3 = $9NodeUtils.NodeUtils.getChild("rank3", this.node);
    this.nameLabel = $9NodeUtils.NodeUtils.getChild("name", this.node).getComponent(cc.Label);
    this.avatarBg = $9NodeUtils.NodeUtils.getChild("avatarBg", this.node);
    this.avatarNode = $9NodeUtils.NodeUtils.getChild('avatarBg/mask/avatar', this.node);
    this.passLevelNum = $9NodeUtils.NodeUtils.getChild("passLevel", this.node).getComponent(cc.Label);
    this.province = $9NodeUtils.NodeUtils.getChild("province", this.node).getComponent(cc.Label);
  };
  _ctor.prototype.initData = function (p1, p2, p3, p4) {
    this.rankType = p1;
    this.index = p2;
    if (p1 == $9GameEmun.RankType.Province) {
      this.provinceRankData = p3;
    } else {
      this.rankData = p3;
    }
    this.isUser = p4;
    this.sort = p3.sort;
    this.initView();
  };
  _ctor.prototype.initView = function () {
    this.rank1 && (this.rank1.active = this.sort >= 1 && this.sort <= 3);
    this.rank2 && (this.rank2.active = this.sort > 3);
    this.rank3 && (this.rank3.active = 0 == this.sort);
    var _bIY = 0;
    if (this.rank2 && this.rank2.active) {
      var _bKs = this.sort.toString();
      if (this.isUser) {
        if (this.sort >= 99 && this.sort <= 999) {
          _bKs = '99+';
        } else if (this.sort >= 999 && this.sort <= 10000) {
          _bKs = "999+";
        } else {
          this.sort >= 10000 && (_bKs = "10w+");
        }
      }
      this.rank2.getChildByName("label").getComponent(cc.Label).string = _bKs;
    }
    this.nameLabel.node.active = this.rankType != $9GameEmun.RankType.Province;
    this.avatarBg.active = this.rankType != $9GameEmun.RankType.Province;
    this.province.node.active = this.rankType == $9GameEmun.RankType.Province;
    if (this.rankType == $9GameEmun.RankType.Province) {
      _bIY = this.provinceRankData.level;
      this.province.string = this.provinceRankData.province;
    } else {
      this.nameLabel.string = '' == this.rankData.nickname ? "游客_" + this.rankData.openid.substring(this.rankData.openid.length - 6) : this.rankData.nickname;
      _bIY = this.rankData.level;
      if (this.rankData.avatarurl && this.rankData.avatarurl.startsWith("http")) {
        $9ImageManager.ImageManager.getInstance().setNetWorkTexture2D(this.rankData.avatarurl, this.avatarNode);
      } else {
        this.avatarNode.getComponent(cc.Sprite).spriteFrame = this.defaultAvatar;
      }
    }
    if (this.rank1 && this.rank1.active) {
      var _clN;
      _clN = 1 == this.sort ? "Res/img_008" : 2 == this.sort ? "Res/img_007" : 'Res/img_006';
      $9SpriteUtils.SpriteUtils.setBundleSprite(this.rank1, $9UIConfig.BundleName.RankPopup, _clN);
    }
    this.passLevelNum.string = _bIY.toString() + '关';
  };
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "defaultAvatar", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.RankItem = exp_RankItem;