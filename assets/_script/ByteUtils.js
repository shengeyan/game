Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ByteUtils = undefined;
var exp_ByteUtils = function () {
  function _ctor() {}
  _ctor.isStrHeadByStr = function (p0, p1) {
    for (var _gn = 0; _gn < p1.length; _gn++) {
      if (p0[_gn] != p1.charCodeAt(_gn)) {
        return false;
      }
    }
    return true;
  };
  _ctor.bytes2Str = function (p0) {
    return String.fromCharCode.apply(String, p0);
  };
  return _ctor;
}();
exports.ByteUtils = exp_ByteUtils;