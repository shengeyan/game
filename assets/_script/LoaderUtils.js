Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LoaderUtils = undefined;
var $9TimeUtils = require("TimeUtils");
var exp_LoaderUtils = function () {
  function _ctor() {}
  _ctor.loadRemote = function (p0, p1, p2, p3, p4) {
    undefined === p2 && (p2 = null);
    undefined === p3 && (p3 = 3);
    undefined === p4 && (p4 = null);
    var _kC = cc.assetManager.assets.get(p0);
    if (_kC) {
      p2 && p2(null, _kC);
    } else if (p3 <= 0) {
      p2 && p2(new Error("超出请求次数:" + p0), null);
    } else {
      null == p4 && (p4 = $9TimeUtils.TimeUtils.getTime() + 3e3);
      if ($9TimeUtils.TimeUtils.isPassTime(p4, 3)) {
        p2 && p2(new Error("超出请求时间:" + p0), null);
      } else {
        p3--, cc.assetManager.loadRemote(p0, p1, function (p5, p6) {
          if (p5) {
            _ctor.loadRemote(p0, p1, p2, p3, p4);
          } else {
            p2 && p2(p5, p6);
          }
        });
      }
    }
  };
  return _ctor;
}();
exports.LoaderUtils = exp_LoaderUtils;