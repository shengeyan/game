Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NodeUtils = undefined;
var $9PointUtils = require("PointUtils");
var exp_NodeUtils = function () {
  function _ctor() {}
  _ctor.setParent = function (p0, p1) {
    var _gU = p0.convertToWorldSpaceAR(cc.v3());
    p0.removeFromParent(false);
    p0.setParent(p1);
    p0.setPosition(p1.convertToNodeSpaceAR(_gU));
  };
  _ctor.foreachParent = function (p0, p1) {
    var _mu = p0.parent;
    if (_mu) {
      p1(_mu);
      this.foreachParent(_mu, p1);
    }
  };
  _ctor.foreachNode = function (p0, p1) {
    var _qG = p0.children;
    var _rw = null;
    for (var _sd = 0; _sd < _qG.length; _sd++) {
      p1(_rw = _qG[_sd]);
      this.foreachNode(_rw, p1);
    }
  };
  _ctor.getChild = function (p0, p1) {
    if (p0) {
      var _xn = p0.split("/");
      var _yh = _xn.length - 1;
      for (var _zf = 0; _zf < _yh; _zf++) {
        if (null == (p1 = p1.getChildByName(_xn[_zf]))) {
          cc.error("查找子节点,路径" + p0 + "错了");
          return null;
        }
      }
      return p1.getChildByName(_xn[_yh]);
    }
    cc.error("传入的name不能为空");
    return null;
  };
  _ctor.searchChildrenNode = function (p0, p1) {
    var _HH = [p0];
    this.foreachNode(p0, function (p2) {
      _HH.push(p2);
    });
    for (var _Kt = 0; _Kt < _HH.length; _Kt++) {
      if (p1 == _HH[_Kt]) {
        return true;
      }
    }
    return false;
  };
  _ctor.searchChildrenAndSaveInMap = function (p0, p1) {
    if (null != p0) {
      if (null != p1) {
        this.foreachNode(p0, function (p2) {
          p1[p2.name] = p2;
        });
      } else {
        cc.error("NodeUtils map == null");
      }
    } else {
      cc.error("NodeUtils node == null");
    }
  };
  _ctor.searchChildrenAndSaveInMapByParentName = function (p0, p1, p2) {
    if (null != p0) {
      if (null != p1) {
        if (null != p2) {
          this.foreachNode(this.seekC(p0, p1), function (p3) {
            p2[p3.name] = p3;
          });
        } else {
          cc.error("NodeUtils map == null");
        }
      } else {
        cc.error("NodeUtils mainLayerName == null");
      }
    } else {
      cc.error("NodeUtils thisNode == null");
    }
  };
  _ctor.getLocalPos = function (p0, p1) {
    return p1.convertToNodeSpaceAR(p0);
  };
  _ctor.getTargetLocalPosAtNode = function (p0, p1) {
    return this.getLocalPos(this.getWorldPos(p0), p1);
  };
  _ctor.getWorldPos = function (p0) {
    var _bnC = p0.parent || null;
    if (null != _bnC) {
      return cc.v2(_bnC.convertToWorldSpaceAR(p0.getPosition()));
    } else {
      return cc.v2(0, 0);
    }
  };
  _ctor.getTryWorldPosOffset = function (p0, p1) {
    var _bte = p0.position;
    this.setWorldPos(p0, p1);
    var _buO = p0.position.sub(_bte);
    p0.position = _bte;
    return _buO;
  };
  _ctor.setWorldPos = function (p0, p1, p2) {
    var _byF = "number" == typeof p1 ? cc.v2(p1, p2) : p1;
    var _bAv = p0.parent || null;
    if (null != _bAv) {
      _byF = cc.v2(_bAv.convertToNodeSpaceAR(_byF));
      p0.setPosition(_byF);
      return _byF;
    }
  };
  _ctor.setWorldPosX = function (p0, p1) {
    var _bGe = this.getWorldPos(p0);
    _bGe.x = p1;
    this.setWorldPos(p0, _bGe);
  };
  _ctor.setWorldPosY = function (p0, p1) {
    var _bJU = this.getWorldPos(p0);
    _bJU.y = p1;
    this.setWorldPos(p0, _bJU);
  };
  _ctor.setWorldPosAlignNode = function (p0, p1) {
    this.setWorldPos(p0, this.getWorldPos(p1));
  };
  _ctor.getNodePosByReferNode = function (p0, p1) {
    return this.worldPos2NodeParentPos(this.getWorldPos(p0), p1);
  };
  _ctor.worldPos2NodeParentPos = function (p0, p1) {
    var _bTL = p1.parent;
    if (null == _bTL) {
      return cc.error("NodeUtils node.parent == null"), p0;
    } else {
      return cc.v2(_bTL.convertToNodeSpaceAR(p0));
    }
  };
  _ctor.getNodeWorldDiffVector = function (p0, p1) {
    return this.getWorldPos(p1).sub(this.getWorldPos(p0));
  };
  _ctor.setTouchEnabledFalse = function (p0) {
    if (p0) {
      if (p0 instanceof cc.Node) {
        p0.targetOff(p0);
      } else {
        p0 instanceof cc.Button && (p0.clickEvents = []);
      }
    }
  };
  _ctor.scaleLimitToSize = function (p0, p1) {
    if (null != p0) {
      var _ciG = p1.width / p0.width;
      var _cjN = p1.height / p0.height;
      p0.scale = _ciG < _cjN ? _ciG : _cjN;
    } else {
      cc.error("NodeUtils node == null");
    }
  };
  _ctor.seekC = function (p0, p1) {
    if (p0) {
      if (p1 === p0.name) {
        return p0;
      }
      var _cqS = p0.children;
      var _crK = null;
      for (var _cst = 0; _cst < _cqS.length; _cst++) {
        if (_crK = this.seekC(_cqS[_cst], p1)) {
          return _crK;
        }
      }
    }
  };
  _ctor.seekCN = function (p0, p1, p2) {
    var _cxL = this.seekC(p0, p1);
    if (null == _cxL) {
      return cc.error("'NodeUtils fromNode == null'"), null;
    } else {
      return this.seekC(_cxL, p2);
    }
  };
  _ctor.removeChildrenFromIndex = function (p0, p1) {
    if (null != p1) {
      if (p1 < 0) {
        cc.error("NodeUtils beginIndex < 0");
      } else {
        var _cGb = p0.children;
        for (var _cHa = p1; _cGb.length > p1;) {
          p0.removeChild(_cGb[_cHa], true);
        }
      }
    } else {
      cc.error("NodeUtils beginIndex == null");
    }
  };
  _ctor.destroyAllChildren = function (p0) {
    var _cMD = p0.children;
    for (var _cNy = _cMD.length - 1; _cNy >= 0; _cNy--) {
      _cMD[_cNy].destroy();
    }
  };
  _ctor.recordPosAtNode = function (p0) {
    if (null != p0) {
      p0.__curPos__ = p0.getPosition();
    } else {
      cc.error("NodeUtils node == null");
    }
  };
  _ctor.getRecordPosAtNode = function (p0) {
    if (null != p0) {
      return p0.getPosition();
    } else {
      return cc.error("NodeUtils node == null"), null;
    }
  };
  _ctor.getBoundingBox = function (p0) {
    var _cZq = this.getWorldPos(p0);
    var _dap = cc.rect();
    var _daW = p0.width * p0.scaleX;
    var _dcc = p0.height * p0.scaleY;
    _dap.x = _cZq.x - p0.anchorX * _daW;
    _dap.y = _cZq.y - p0.anchorY * _dcc;
    p0.width = _daW;
    p0.height = _dcc;
    return _dap;
  };
  _ctor.getWorldBoundingBox = function (p0) {
    var _diO = p0.getBoundingBox();
    var _djM = new cc.Rect();
    var _dkx = cc.mat4();
    var _dle = p0.parent;
    _dle && _dle.getWorldMatrix(_dkx);
    _diO.transformMat4(_djM, _dkx);
    return _djM;
  };
  _ctor.getWorldAngle = function (p0) {
    if (null == p0) {
      return 0;
    } else {
      return p0.angle + this.getWorldAngle(p0.parent);
    }
  };
  _ctor.setWorldAngle = function (p0, p1) {
    p0.angle += p1 - this.getWorldAngle(p0);
  };
  _ctor.getNodesMidPointAtWorld = function (p0) {
    var _dwr = [];
    for (var _dwW = 0; _dwW < p0.length; _dwW++) {
      _dwr.push(this.getWorldPos(p0[_dwW]));
    }
    return $9PointUtils.PointUtils.calMidPoint(_dwr);
  };
  _ctor.getScaleByAllParent = function (p0) {
    var _dCc = 1;
    for (var _dCG = p0.parent; _dCG;) {
      _dCc *= _dCG.scale;
      _dCG = _dCG.parent;
    }
    return _dCc;
  };
  _ctor.childrenCountByRegex = function (p0, p1, p2) {
    var _dHx = [].concat(p0.children);
    var _dIy = new RegExp(p1, p2);
    return _dHx.filter(function (p3) {
      return _dIy.test(p3.name);
    });
  };
  _ctor.checkChildPos = function (p0) {
    var _dMQ = p0.parent.width * p0.parent.scaleX;
    var _dOk = p0.parent.height * p0.parent.scaleY;
    var _dPF = p0.width * p0.scaleX;
    var _dQL = p0.height * p0.scaleY;
    var _dRS = p0.getPosition();
    if (_dPF < _dMQ) {
      p0.x = 0;
    } else {
      var _dUm = _dMQ / 2 - (_dRS.x + _dPF / 2);
      var _dVF = _dMQ - _dPF - _dUm;
      _dVF > 0 && (p0.x -= _dVF);
      _dUm > 0 && (p0.x += _dUm);
    }
    if (_dQL < _dOk) {
      p0.y = 0;
    } else {
      var _eat = _dOk / 2 - (_dRS.y + _dQL / 2);
      var _ebM = _dOk - _dQL - _eat;
      _ebM > 0 && (p0.y -= _ebM);
      _eat > 0 && (p0.y += _eat);
    }
  };
  return _ctor;
}();
exports.NodeUtils = exp_NodeUtils;