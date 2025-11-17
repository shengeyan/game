var _0x3ff30c2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_BaseRichText = function (p0) {
  function _ctor() {
    var _Pl = null !== p0 && p0.apply(this, arguments) || this;
    _Pl.isOpenLeftAlign = true;
    _Pl.minHeight = 0;
    _Pl.initHeight = 0;
    return _Pl;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    var _Vc = this.node.getComponent(cc.RichText);
    this.isOpenLeftAlign && (_Vc.horizontalAlign = cc.macro.TextAlignment.CENTER);
    this.initHeight = this.node.height;
  };
  _ctor.prototype.setRichText = function (p1) {
    var _bac = this.node.getComponent(cc.RichText);
    _bac.string = p1;
    _bac._updateRichText();
    this.isOpenLeftAlign && this.node.height > this.initHeight && (_bac.horizontalAlign = cc.macro.TextAlignment.LEFT);
    0 != this.minHeight && this.node.height < this.minHeight && (this.node.height = this.minHeight);
  };
  cc__decorate([ccp_property({
    displayName: "是否开启换行后文本左对齐"
  })], _ctor.prototype, "isOpenLeftAlign", undefined);
  cc__decorate([ccp_property({
    displayName: "最小尺寸"
  })], _ctor.prototype, "minHeight", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.RichText);
exports.default = def_BaseRichText;