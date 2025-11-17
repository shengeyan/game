Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ArrayUtils = undefined;
var exp_ArrayUtils = function () {
  function _ctor() {}
  _ctor["delete"] = function (p0, p1) {
    var _ge = function _0xd5656d(p2) {
      p0.splice(p0.findIndex(function (p3) {
        return p3.id === p1[p2].id;
      }), 1);
    };
    for (var _kf = 0; _kf < p1.length; _kf++) {
      _ge(_kf);
    }
  };
  _ctor.moveUp = function (p0, p1) {
    var _nr = [];
    var _nR = function _0x2e7ef7(p2) {
      _nr.push(p0.findIndex(function (p3) {
        return p3.id === p1[p2].id;
      }));
    };
    for (var _rP = 0; _rP < p1.length; _rP++) {
      _nR(_rP);
    }
    _nr.sort(function (p2, p3) {
      return p2 - p3;
    });
    for (var _vX = 0; _vX < _nr.length; _vX++) {
      var _xr = p0;
      if (0 != _nr[_vX]) {
        p0[_nr[_vX]] = p0.splice(_nr[_vX] - 1, 1, _xr[_nr[_vX]])[0];
      } else {
        p0.push(p0.shift());
      }
    }
  };
  _ctor.moveDown = function (p0, p1) {
    var _Ea = [];
    var _EA = function _0x435c35(p2) {
      _Ea.push(p0.findIndex(function (p3) {
        return p3.id === p1[p2].id;
      }));
    };
    for (var _Iy = 0; _Iy < p1.length; _Iy++) {
      _EA(_Iy);
    }
    _Ea.sort(function (p2, p3) {
      return p3 - p2;
    });
    for (var _ME = 0; _ME < _Ea.length; _ME++) {
      var _NY = p0;
      if (_Ea[_ME] != p0.length - 1) {
        p0[_Ea[_ME]] = p0.splice(_Ea[_ME] + 1, 1, _NY[_Ea[_ME]])[0];
      } else {
        p0.unshift(p0.splice(_ME, 1)[0]);
      }
    }
  };
  _ctor.topping = function (p0, p1) {
    var _Vs = null;
    var _VU = function _0x615680(p2) {
      -1 < (_Vs = p0.findIndex(function (p3) {
        return p3.id === p1[p2].id;
      })) && p0.unshift(p0.splice(_Vs, 1)[0]);
    };
    for (var _baZ = p1.length - 1; _baZ >= 0; _baZ--) {
      _VU(_baZ);
    }
  };
  _ctor.setting = function (p0, p1) {
    var _bev = null;
    var _beX = function _0x296abd(p2) {
      _bev = p0.findIndex(function (p3) {
        return p3.id === p1[p2].id;
      });
      var _biF = p0;
      if (_bev != p0.length - 1) {
        p0.push(_biF[_bev]);
        p0.splice(_bev, 1);
      }
    };
    for (var _bmt = 0; _bmt < p1.length; _bmt++) {
      _beX(_bmt);
    }
  };
  _ctor.splitArray = function (p0, p1) {
    undefined === p1 && (p1 = 1);
    if (1 == p1 || null == p1) {
      return p0;
    }
    var _bsq = [];
    var _bsQ = [];
    for (var _btv = 0; _btv < p0.length; _btv += p1) {
      _bsQ = [];
      for (var _bvD = _btv; _bvD < _btv + p1; _bvD++) {
        null != p0[_bvD] && _bsQ.push(p0[_bvD]);
      }
      _bsq.push(_bsQ);
    }
    return _bsq;
  };
  _ctor.filter = function (p0, p1) {
    var _bBv = [];
    var _bBV = null;
    for (var _bCC = 0; _bCC < p0.length; _bCC++) {
      p1(_bBV = p0[_bCC], _bCC) && _bBv.push(_bBV);
    }
    return _bBv;
  };
  _ctor.filterFirst = function (p0, p1) {
    var _bHG = null;
    for (var _bIn = 0; _bIn < p0.length; _bIn++) {
      if (p1(_bHG = p0[_bIn], _bIn)) {
        return _bHG;
      }
    }
    return null;
  };
  _ctor.remove = function (p0, p1, p2) {
    undefined === p2 && (p2 = 1);
    p0.splice(p1, p2);
  };
  _ctor.safeRemove = function (p0, p1) {
    if (null != p0) {
      var _bRw = [];
      for (var _bSd = 0; _bSd < p0.length; _bSd++) {
        p1(p0[_bSd], _bSd) && _bRw.push(_bSd);
      }
      for (_bSd = _bRw.length - 1; _bSd >= 0; _bSd--) {
        this.remove(p0, _bRw[_bSd]);
      }
    } else {
      cc.error("[ArrayUtils] array == null");
    }
  };
  _ctor.merge = function (p0, p1) {
    if (null != p1) {
      for (var _cbo = 0; _cbo < p1.length; _cbo++) {
        p0.push(p1[_cbo]);
      }
    }
  };
  _ctor.GetNotSameRandomNum = function (p0, p1, p2) {
    var _cfE = [];
    for (var _cgj = p0; _cgj < p1; _cgj++) {
      _cfE[_cgj] = _cgj;
    }
    _cfE.sort(function () {
      return Math.random() - .5;
    });
    return _cfE.slice(0, p2);
  };
  _ctor.shuffleArray = function (p0) {
    var _cmb;
    var _cmw;
    var _cmR = p0.slice();
    for (var _cnL = _cmR.length; 0 !== _cnL;) {
      _cmw = Math.floor(Math.random() * _cnL);
      _cmb = _cmR[_cnL -= 1];
      _cmR[_cnL] = _cmR[_cmw];
      _cmR[_cmw] = _cmb;
    }
    return _cmR;
  };
  _ctor.isObject = function (p0) {
    return "[object Object]" === Object.prototype.toString.call(p0);
  };
  _ctor.isEmptyObject = function (p0) {
    return _ctor.isObject(p0) && 0 === Object.keys(p0).length;
  };
  _ctor.resetObject = function (p0) {
    if (this.isObject(p0)) {
      Object.keys(p0).forEach(function (p1) {
        delete p0[p1];
      });
      p0 = {};
    }
  };
  _ctor.statsCount = function (p0) {
    return p0.reduce(function (p1, p2) {
      p1[p2] = (p1[p2] || 0) + 1;
      return p1;
    }, {});
  };
  return _ctor;
}();
exports.ArrayUtils = exp_ArrayUtils;