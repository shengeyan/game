var _0x58c3b;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GetCollectItem = undefined;
var $9BaseComponent = require("BaseComponent");
var $9BundleUtils = require("BundleUtils");
var $9NodeUtils = require("NodeUtils");
var $9UIConfig = require("UIConfig");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GetCollectItem = function (p0) {
  function _ctor() {
    var _Vd = null !== p0 && p0.apply(this, arguments) || this;
    _Vd.lightNode = null;
    _Vd.iconNode = null;
    _Vd.nameLabel = null;
    return _Vd;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.load = function () {
    p0.prototype.load.call(this);
    this.initNode();
  };
  _ctor.prototype.initNode = function () {
    this.lightNode = $9NodeUtils.NodeUtils.getChild('light', this.node);
    this.iconNode = $9NodeUtils.NodeUtils.getChild("icon", this.node);
    this.nameLabel = $9NodeUtils.NodeUtils.getChild('name', this.node).getComponent(cc.Label);
  };
  _ctor.prototype.initData = function (p1) {
    var _bja = this;
    if (p1) {
      this.nameLabel.string = p1;
      $9BundleUtils.BundleUtils.loadBundleInnerResByBundleNameSync($9UIConfig.BundleName.Collect, p1, cc.SpriteFrame).then(function (p2) {
        p2 && (_bja.iconNode.getComponent(cc.Sprite).spriteFrame = p2);
      });
      cc.tween(this.lightNode).by(0.5, {
        angle: 60
      }).repeatForever().start();
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.GetCollectItem = exp_GetCollectItem;