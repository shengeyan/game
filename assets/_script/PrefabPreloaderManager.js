Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PrefabPreloaderManager = undefined;
var $9Instance = require("Instance");
var $9BundleUtils = require("BundleUtils");
var exp_PrefabPreloaderManager = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.preloadAssetsAtBundle = function (p0, p1, p2, p3) {
    $9BundleUtils.BundleUtils.loadBundleInnerResByBundleName(p0, p1, p2, p3);
  };
  _ctor.prototype.preloadAtBundle = function (p0, p1, p2) {
    this.preloadAssetsAtBundle(p0, p1, cc.Prefab, function (p3) {
      p3 && cc.error("PrefabPreloaderManager preloadPrefabAtResources:", p3, p0);
      cc.log("PrefabPreloaderManager preloadPrefabAtResources finish:", p1);
      p2 && p2();
    });
  };
  _ctor.prototype.preloadAtResources = function (p0, p1) {
    this.preloadAssetsAtBundle("resources", p0, cc.Prefab, function () {
      cc.log("PrefabPreloader preloadPrefabAtResources finish:", p0);
      p1 && p1();
    });
  };
  return _ctor;
}();
exports.PrefabPreloaderManager = exp_PrefabPreloaderManager;