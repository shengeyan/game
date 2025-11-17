var _0x38e;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RankUpItem = undefined;
var $9ImageManager = require("ImageManager");
var $9BaseComponent = require("BaseComponent");
var $9NodeUtils = require("NodeUtils");
var $9RandomUtils = require("RandomUtils");
var $9GameUser = require("GameUser");
var $9ConfigManager = require("ConfigManager");
var $9ServerManager = require("ServerManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var _0x10f4c6 = [{
  maxLevel: 5,
  minVal: 20000,
  maxVal: 50000
}, {
  maxLevel: 10,
  minVal: 12000,
  maxVal: 20000
}, {
  maxLevel: 15,
  minVal: 8000,
  maxVal: 12000
}, {
  maxLevel: 20,
  minVal: 6000,
  maxVal: 8000
}, {
  maxLevel: 25,
  minVal: 4000,
  maxVal: 6000
}, {
  maxLevel: 30,
  minVal: 3000,
  maxVal: 4000
}, {
  maxLevel: 35,
  minVal: 2500,
  maxVal: 3000
}, {
  maxLevel: 40,
  minVal: 2000,
  maxVal: 2500
}, {
  maxLevel: 45,
  minVal: 1500,
  maxVal: 2000
}, {
  maxLevel: 50,
  minVal: 1000,
  maxVal: 1500
}, {
  maxLevel: 60,
  minVal: 800,
  maxVal: 1000
}, {
  maxLevel: 70,
  minVal: 600,
  maxVal: 800
}, {
  maxLevel: 80,
  minVal: 500,
  maxVal: 600
}, {
  maxLevel: 100,
  minVal: 400,
  maxVal: 500
}, {
  maxLevel: 150,
  minVal: 250,
  maxVal: 400
}, {
  maxLevel: 200,
  minVal: 100,
  maxVal: 250
}, {
  maxLevel: Infinity,
  minVal: 30,
  maxVal: 100
}];
var exp_RankUpItem = function (p0) {
  function _ctor() {
    var _cXU = null !== p0 && p0.apply(this, arguments) || this;
    _cXU.mScrollView = null;
    _cXU.mMeItem = null;
    _cXU.mCurMeRank = 0;
    return _cXU;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.load = function () {
    p0.prototype.load.call(this);
    this.initNode();
  };
  _ctor.prototype.initNode = function () {
    this.mScrollView = this.node.getChildByName("scrollview").getComponent(cc.ScrollView);
    this.mMeItem = this.node.getChildByName('me');
  };
  _ctor.prototype.initRankData = function () {
    var _djW = $9GameUser.GameUser.getInstance().currentLevel;
    var _dln = $9ConfigManager.ConfigManager.getInstance().getConfRankRandom();
    for (var _dmV = 0; _dmV < this.mScrollView.content.children.length; _dmV++) {
      var _doN = this.mScrollView.content.children[_dmV];
      this.setRankItemView(_doN, _dmV, _dln[_dmV], _djW);
    }
    this.setMeItemView();
  };
  _ctor.prototype.setMeItemView = function () {
    var _dtD = this.getRankItemComponents(this.mMeItem);
    var _duP = _dtD.name;
    var _dvB = _dtD.avatar;
    var _dwp = _dtD.rankNo;
    var _dxd = _dtD.passLevel;
    var _dxU = $9GameUser.GameUser.getInstance();
    var _dyY = $9GameUser.GameUser.getInstance().currentLevel;
    _duP && (_duP.getComponent(cc.Label).string = '' == _dxU.userName ? "游客_" + _dxU.openid.substring(_dxU.openid.length - 6) : _dxU.userName);
    _dvB && _dxU.userIcon && _dxU.userIcon.startsWith("http") && $9ImageManager.ImageManager.getInstance().setNetWorkTexture2D(_dxU.userIcon, _dvB);
    _dwp && (_dwp.getComponent(cc.Label).string = (this.mCurMeRank + 15).toString());
    _dxd && (_dxd.getComponent(cc.Label).string = _dyY.toString() + '关');
  };
  _ctor.prototype.setRankItemView = function (p1, p2, p3, p4) {
    if (p3) {
      var _dNf = this.getRankItemComponents(p1);
      var _dOp = _dNf.name;
      var _dPc = _dNf.avatar;
      var _dPR = _dNf.rankNo;
      var _dQG = _dNf.passLevel;
      this.setUserName(_dOp, p3.nickname);
      this.setUserAvatar(_dPc, p3.avatarurl);
      this.setRankNumber(_dPR, p2);
      this.setPassLevel(_dQG, p2, p4);
    }
  };
  _ctor.prototype.getRankItemComponents = function (p1) {
    var _dXx;
    var _dXS;
    var _dYn;
    return {
      name: null === (_dXx = $9NodeUtils.NodeUtils.getChild("name", p1)) || undefined === _dXx ? undefined : _dXx.getComponent(cc.Label),
      avatar: $9NodeUtils.NodeUtils.getChild('avatarBg/mask/avatar', p1),
      rankNo: null === (_dXS = $9NodeUtils.NodeUtils.getChild("rank2/label", p1)) || undefined === _dXS ? undefined : _dXS.getComponent(cc.Label),
      passLevel: null === (_dYn = $9NodeUtils.NodeUtils.getChild("passLevel", p1)) || undefined === _dYn ? undefined : _dYn.getComponent(cc.Label)
    };
  };
  _ctor.prototype.setUserName = function (p1, p2) {
    p1 && p2 && (p1.string = p2);
  };
  _ctor.prototype.setUserAvatar = function (p1, p2) {
    p1 && (null == p2 ? undefined : p2.startsWith('http')) && $9ImageManager.ImageManager.getInstance().setNetWorkTexture2D(p2, p1);
  };
  _ctor.prototype.setRankNumber = function (p1, p2) {
    var _etp = this;
    if (p1) {
      var _euq = [];
      _euq = 1 == this.mCurMeRank ? [function (p3) {
        return _etp.mCurMeRank + (p3 + 1);
      }, function (p3) {
        return _etp.mCurMeRank + (p3 + 1);
      }, function (p3) {
        return _etp.mCurMeRank + (p3 + 1);
      }] : 2 == this.mCurMeRank ? [function () {
        return 1;
      }, function (p3) {
        return _etp.mCurMeRank + p3;
      }, function (p3) {
        return _etp.mCurMeRank + p3;
      }] : [function () {
        return _etp.mCurMeRank - 2;
      }, function () {
        return _etp.mCurMeRank - 1;
      }, function (p3) {
        return _etp.mCurMeRank + (p3 - 1);
      }];
      var _eKb = Math.min(p2, _euq.length - 1);
      var _eLq = "function" == typeof _euq[_eKb] ? _euq[_eKb](p2) : _euq[2](p2);
      p1.string = _eLq.toString();
    }
  };
  _ctor.prototype.setPassLevel = function (p1, p2, p3) {
    if (p1) {
      var _eRc = [];
      var _eRE = (_eRc = 1 == this.mCurMeRank ? [function (p4, p5) {
        var _eTx = $9RandomUtils.RandomUtils.randInt(2 * p5, 2 * (p5 + 1));
        return Math.max(1, p4 - _eTx);
      }] : 2 == this.mCurMeRank ? [function (p4) {
        return p4 + $9RandomUtils.RandomUtils.randInt(5, 10);
      }, function (p4, p5) {
        var _eZD = $9RandomUtils.RandomUtils.randInt(2 * p5, 2 * (p5 + 1));
        return Math.max(1, p4 - _eZD);
      }] : [function (p4) {
        return p4 + $9RandomUtils.RandomUtils.randInt(5, 10);
      }, function (p4) {
        return p4 + $9RandomUtils.RandomUtils.randInt(1, 5);
      }, function (p4, p5) {
        var _fhi = $9RandomUtils.RandomUtils.randInt(2 * p5, 2 * (p5 + 1));
        return Math.max(1, p4 - _fhi);
      }])[Math.min(p2, _eRc.length - 1)](p3, p2);
      p1.string = _eRE + '关';
    }
  };
  _ctor.prototype.start = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _foK;
      return cc__generator(this, function (p1) {
        switch (p1.label) {
          case 0:
            p0.prototype.start.call(this);
            this.mScrollView.scrollToBottom(0);
            _foK = this;
            return [4, this.getUserRank()];
          case 1:
            _foK.mCurMeRank = p1.sent();
            this.mCurMeRank = this.mCurMeRank < 1 ? 1 : this.mCurMeRank;
            this.initRankData();
            this.playAnimation();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.getUserRank = function () {
    return cc__awaiter(this, undefined, Promise, function () {
      var _fCz;
      return cc__generator(this, function () {
        if ((_fCz = $9GameUser.GameUser.getInstance()).userName && '' != _fCz.userName) {
          return [2, this.fetchServerRank()];
        } else {
          return [2, this.setRandomInterval()];
        }
      });
    });
  };
  _ctor.prototype.fetchServerRank = function () {
    return new Promise(function (p1) {
      $9ServerManager.ServerManager.getInstance().getServerUserCurrentRank(function (p2) {
        p1(p2);
      });
    });
  };
  _ctor.prototype.setRandomInterval = function () {
    var _fOQ = $9GameUser.GameUser.getInstance().currentLevel;
    var _fQh = _0x10f4c6.find(function (p1) {
      return _fOQ < p1.maxLevel;
    }) || _0x10f4c6[_0x10f4c6.length - 1];
    return $9RandomUtils.RandomUtils.randInt(_fQh.minVal, _fQh.maxVal);
  };
  _ctor.prototype.playAnimation = function () {
    var _fVO = this;
    this.scheduleOnce(function () {
      _fVO.meRankNoScroll();
      var _fXO = 260;
      var _fYr = 2;
      if (1 == _fVO.mCurMeRank) {
        _fXO += 194;
        _fYr = 0;
      } else if (2 == _fVO.mCurMeRank) {
        _fXO += 97, _fYr = 1;
      }
      cc.tween(_fVO.mMeItem).parallel(cc.tween(_fVO.mMeItem).to(1, {
        scale: 1.2
      }), cc.tween(_fVO.mMeItem).by(1, {
        y: _fXO
      })).to(0.2, {
        scale: 1
      }).call(function () {
        _fVO.mScrollView.content.insertChild(_fVO.mMeItem, _fYr);
      }).start();
      _fVO.mScrollView.scrollToTop(1.5);
    }, 1);
  };
  _ctor.prototype.meRankNoScroll = function () {
    var _glE = $9NodeUtils.NodeUtils.getChild("rank2/label", this.mMeItem);
    if (_glE) {
      var _gnG = this.mCurMeRank + 15;
      var _goA = 0;
      cc.tween(_glE).call(function () {
        _glE.getComponent(cc.Label).string = (_gnG - _goA).toString();
        _goA++;
      }).delay(0.06666666666666667).union().repeat(16).start();
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.RankUpItem = exp_RankUpItem;