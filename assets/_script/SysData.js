Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SysData = exports.ShareRewardType = undefined;
var _0x577d77;
var $9Instance = require("Instance");
(function (p0) {
  p0[p0.Tips = 0] = "Tips";
  p0[p0.Answer = 1] = "Answer";
})(_0x577d77 = exports.ShareRewardType || (exports.ShareRewardType = {}));
var exp_SysData = function () {
  function _ctor() {
    this.playRewardVideoAd = false;
    this.sharing = false;
    this.shareTime = 0;
    this.isAdConvertShare = false;
    this.shareRewardType = _0x577d77.Tips;
    this.loadLevelError = false;
    this.levelStartTime = 0;
    this.startBackupAdmin = false;
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  return _ctor;
}();
exports.SysData = exp_SysData;