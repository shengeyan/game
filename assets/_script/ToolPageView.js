Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ToolPageView = undefined;
var exp_ToolPageView = function () {
  function _ctor(p0, p1, p2) {
    this.pageView = null;
    this.configs = [];
    this.callback = null;
    this._finishLoadPageCallback = null;
    this.pageView = p0;
    this.configs = p1;
    this.callback = p2;
  }
  _ctor.prototype.startLoadPage = function () {
    var _lb = this.pageView.getComponent(cc.PageView);
    var _mm = this.pageView.children[0];
    var _nj = _mm.children[0];
    var _oc = null;
    _lb.removeAllPages();
    for (var _pr = 0; _pr < this.configs.length; _pr++) {
      if (_pr + 1 > _mm.childrenCount) {
        (_oc = cc.instantiate(_nj)).parent = null;
        _oc.active = true;
        this._hidePageInnerContent(_oc);
        _lb.addPage(_oc);
      }
    }
    this._finishLoadPageCallback && this._finishLoadPageCallback();
  };
  _ctor.prototype._hidePageInnerContent = function (p0) {
    var _yG = p0.children;
    for (var _zB = 0; _zB < _yG.length; _zB++) {
      _yG[_zB].opacity = 0;
    }
  };
  _ctor.prototype.triggerTurning = function () {
    var _Db = this.pageView.getComponent(cc.PageView);
    var _Em = _Db.getCurrentPageIndex();
    var _Fp = this.pageView.children[0];
    var _Gm = Math.max(0, _Em - 3);
    var _Hk = Math.min(this.configs.length, _Em + 3);
    cc.log("ToolPageView >>>>>>>> 触发页面滚动");
    cc.log("ToolPageView >>>>>>>> 当前页面: " + _Em);
    for (var _KF = _Gm; _KF < _Hk; _KF++) {
      if (Math.abs(_Em - _KF) <= 1) {
        this.triggerPageInit(_Db, _Fp, _KF);
      } else {
        this._hidePageInnerContent(_Fp.children[_KF]);
      }
    }
  };
  _ctor.prototype.triggerPageInit = function (p0, p1, p2) {
    if (this.callback) {
      console.info("ToolPageView >>>>>>>> 触发页面初始化  ", p2);
      this.callback(p0.getPages()[p2], this.configs[p2], p2);
    }
  };
  Object.defineProperty(_ctor.prototype, "finishLoadPageCallback", {
    set(p0) {
      this._finishLoadPageCallback = p0;
    },
    enumerable: false,
    configurable: true
  });
  return _ctor;
}();
exports.ToolPageView = exp_ToolPageView;