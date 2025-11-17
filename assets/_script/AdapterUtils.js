Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AdapterUtils = undefined;
var exp_AdapterUtils = function () {
  function _ctor() {}
  _ctor.adapterCanvas = function (p0) {
    if (0.5622188905547226 < cc.winSize.width / cc.winSize.height) {
      cc.log("平板 宽度=" + cc.winSize.width, "高度=" + cc.winSize.height);
      p0.fitHeight = true;
      p0.fitWidth = false;
      cc.log("平板 宽度 适配后 宽度=" + cc.winSize.width, "高度=" + cc.winSize.height);
    } else {
      p0.fitHeight = false;
      p0.fitWidth = true;
      cc.log("手机");
    }
  };
  return _ctor;
}();
exports.AdapterUtils = exp_AdapterUtils;