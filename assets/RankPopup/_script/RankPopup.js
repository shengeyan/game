var _0x453f;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RankPopup = undefined;
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9List = require("List");
var $9NodeUtils = require("NodeUtils");
var $9PlatformUtils = require("PlatformUtils");
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameManager = require("GameManager");
var $9ServerManager = require("ServerManager");
var $9RankItem = require("RankItem");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_RankPopup = function (p0) {
  function _ctor() {
    var _bdX = null !== p0 && p0.apply(this, arguments) || this;
    _bdX.lightNode = null;
    _bdX.btnClose = null;
    _bdX.btnShare = null;
    _bdX.tabNode = null;
    _bdX.rankNode = null;
    _bdX.rankList = null;
    _bdX.meNode = null;
    _bdX.authUserTip = null;
    _bdX.autoFriendTip = null;
    _bdX.btnAuth = null;
    _bdX.tabAuth = null;
    _bdX.switchTabLabel = null;
    _bdX.subContextNode = null;
    _bdX.subContextView = null;
    _bdX.selectRankType = -1;
    _bdX.totalRankData = null;
    _bdX.provinceRankData = null;
    _bdX.isFriendAuthorize = false;
    _bdX.isUserInfoAuthorize = false;
    _bdX.isFirstUserInfoAuthorize = true;
    _bdX.curMeRank = 0;
    return _bdX;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.load = function () {
    p0.prototype.load.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
    this.loadRankData();
  };
  _ctor.prototype.loadRankData = function () {
    var _bAs = this;
    $9GameData.GameData.serverRankData || $9ServerManager.ServerManager.getInstance().loadServerRankingList();
    $9ServerManager.ServerManager.getInstance().getServerUserCurrentRank(function (p1) {
      _bAs.curMeRank = p1;
    });
  };
  _ctor.prototype.initNode = function () {
    var _bGN = this;
    this.lightNode = $9NodeUtils.NodeUtils.getChild("content/light", this.node);
    this.btnClose = $9NodeUtils.NodeUtils.getChild('content/btnClose', this.node);
    this.btnShare = $9NodeUtils.NodeUtils.getChild("content/btnShare", this.node);
    this.tabNode = $9NodeUtils.NodeUtils.getChild("content/tabNode", this.node);
    this.rankNode = $9NodeUtils.NodeUtils.getChild("content/rankNode", this.node);
    this.rankList = $9NodeUtils.NodeUtils.getChild("content/rankNode/rankList", this.node).getComponent($9List.default);
    this.meNode = $9NodeUtils.NodeUtils.getChild('content/rankNode/me', this.node);
    this.authUserTip = $9NodeUtils.NodeUtils.getChild('content/authUserTip', this.node);
    this.autoFriendTip = $9NodeUtils.NodeUtils.getChild("content/autoFriendTip", this.node);
    this.btnAuth = $9NodeUtils.NodeUtils.getChild('content/authUserTip/btnAuth', this.node);
    this.tabAuth = $9NodeUtils.NodeUtils.getChild("content/authUserTip/btnAuth0", this.node);
    this.switchTabLabel = $9NodeUtils.NodeUtils.getChild("content/rankNode/title/user", this.node).getComponent(cc.Label);
    this.subContextNode = $9NodeUtils.NodeUtils.getChild("content/subContext", this.node);
    this.subContextView = $9NodeUtils.NodeUtils.getChild("view", this.subContextNode).getComponent(cc.SubContextView);
    this.authUserTip.active = false;
    this.autoFriendTip.active = false;
    this.meNode.active = false;
    this.scheduleOnce(function () {
      _bGN.subContextView && _bGN.subContextView.updateSubContextViewport && _bGN.subContextView.updateSubContextViewport();
    }, 0.5);
    this.lightNode && cc.tween(this.lightNode).by(0.5, {
      angle: 45
    }).union().repeatForever().start();
  };
  _ctor.prototype.initBtn = function () {
    var _cpZ = this;
    this.onClickForTouchEnd(this.btnClose, function () {
      $9PlatformManager.PlatformManager.getInstance().hideUserInfoButton();
      _cpZ.subContextView.enabled = false;
      _cpZ.hide();
    });
    this.onClickForTouchEnd(this.btnShare, function () {
      $9PlatformManager.PlatformManager.getInstance().shareAppMessageByReward(function () {
        $9GameManager.GameManager.getInstance().reportGameShare('rank_popup');
      });
    });
    this.tabNode.children.forEach(function (p1, p2) {
      _cpZ.onClickForTouchEnd(p1, function () {
        _cpZ.switchTab(p2);
      });
    });
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.reqUserInfoAuthorize(this.tabAuth);
    this.reqFriendAuthorize();
  };
  _ctor.prototype.reqUserInfoAuthorize = function (p1) {
    var _cJa = this;
    if ($9PlatformUtils.PlatformUtils.isWechat()) {
      var _cKA = p1.getContentSize();
      var _cLA = cc.view.getFrameSize();
      var _cMw = cc.winSize;
      var _cNg = (0.5 * _cMw.width + p1.getPosition().x - 0.5 * _cKA.width) / _cMw.width * _cLA.width;
      var _cPN = (0.5 * _cMw.height - p1.getPosition().y - 0.5 * _cKA.height) / _cMw.height * _cLA.height;
      var _cSy = _cKA.width / _cMw.width * _cLA.width;
      var _cTX = _cKA.height / _cMw.height * _cLA.height;
      $9PlatformManager.PlatformManager.getInstance().createUserInfoButton(function (p2) {
        if (2 == p2) {
          _cJa.isUserInfoAuthorize = true;
          $9GameManager.GameManager.getInstance().reportGameRank();
          _cJa.selectRankType = -1;
          _cJa.switchTab($9GameEmun.RankType.Total);
        } else if (1 == p2) {
          _cJa.isUserInfoAuthorize = true;
        } else {
          $9PlatformManager.PlatformManager.getInstance().destroyUserInfoButton();
          _cJa.isFirstUserInfoAuthorize = false;
          _cJa.reqUserInfoAuthorize(_cJa.btnAuth);
          _cJa.selectRankType = -1;
          _cJa.switchTab($9GameEmun.RankType.Total);
        }
      }, {
        left: _cNg,
        top: _cPN,
        width: _cSy,
        height: _cTX
      });
    } else {
      this.isUserInfoAuthorize = true;
    }
  };
  _ctor.prototype.reqFriendAuthorize = function () {
    var _dph = this;
    if ($9PlatformUtils.PlatformUtils.isWechat()) {
      $9PlatformManager.PlatformManager.getInstance().requestFriendInfo(function (p1) {
        _dph.subContextNode.active = p1;
        _dph.isFriendAuthorize = p1;
        p1 && window.wx.postMessage({
          event: "showRank",
          selfOpenid: $9GameUser.GameUser.getInstance().openid
        });
        _dph.switchTab($9GameEmun.RankType.Friend);
      });
    } else {
      this.switchTab($9GameEmun.RankType.Friend);
    }
  };
  _ctor.prototype.updateMeNode = function () {
    if ($9GameData.GameData.serverRankData && 0 != this.meNode.active) {
      var _dCM = null;
      var _dDq = null;
      if (this.selectRankType == $9GameEmun.RankType.Province) {
        _dDq = $9GameData.GameData.serverRankData.province_rank ? $9GameData.GameData.serverRankData.province_rank : "未上榜";
        _dCM = {
          province: $9GameData.GameData.serverRankData.province_name,
          level: $9GameData.GameData.serverRankData.province_score,
          sort: "未上榜" == _dDq ? 0 : Number(_dDq)
        };
      } else {
        _dDq = $9GameData.GameData.serverRankData.user_rank ? $9GameData.GameData.serverRankData.user_rank : "未上榜";
        _dCM = {
          openid: $9GameUser.GameUser.getInstance().openid,
          nickname: $9GameUser.GameUser.getInstance().userName,
          avatarurl: $9GameUser.GameUser.getInstance().userIcon,
          level: $9GameUser.GameUser.getInstance().currentLevel,
          score: 0,
          sort: "未上榜" == _dDq ? this.curMeRank : Number(_dDq)
        };
      }
      this.meNode.getComponent($9RankItem.RankItem).initData(this.selectRankType, '0', _dCM, true);
    }
  };
  _ctor.prototype.switchTab = function (p1) {
    if (p1 !== this.selectRankType) {
      this.selectRankType = p1;
      this.setTabSelectState(p1);
      var _ecD = p1 === $9GameEmun.RankType.Total;
      var _edP = p1 === $9GameEmun.RankType.Province;
      var _efe = p1 === $9GameEmun.RankType.Friend;
      var _egr = $9PlatformManager.PlatformManager.getInstance();
      if (!(this.isFirstUserInfoAuthorize || this.isUserInfoAuthorize)) {
        if (_ecD) {
          _egr.showUserInfoButton();
        } else {
          _egr.hideUserInfoButton();
        }
      }
      this.authUserTip.active = _ecD && !this.isUserInfoAuthorize;
      this.autoFriendTip.active = _efe && !this.isFriendAuthorize;
      this.rankList.node.active = true;
      if (_ecD && this.isUserInfoAuthorize) {
        this.setTotalRankListItems();
      } else if (_edP) {
        this.setProvinceRankListItems();
      } else {
        this.rankList.node.active = false;
      }
      _efe && !this.isFriendAuthorize && this.reqFriendAuthorize();
      this.subContextNode.active = _efe;
      this.meNode.active = !_efe && (!_ecD || this.isUserInfoAuthorize);
      this.updateMeNode();
      this.switchTabLabel.string = _edP ? '省份' : '玩家';
    }
  };
  _ctor.prototype.onListLevelRender = function (p1, p2) {
    if (this.selectRankType == $9GameEmun.RankType.Total) {
      p1.getComponent($9RankItem.RankItem).initData(this.selectRankType, p2.toString(), this.totalRankData[p2], false);
    } else {
      this.selectRankType == $9GameEmun.RankType.Province && p1.getComponent($9RankItem.RankItem).initData(this.selectRankType, p2.toString(), this.provinceRankData[p2], false);
    }
  };
  _ctor.prototype.setTabBtnState = function (p1, p2) {
    var _eLD = this.tabNode.children[p1];
    _eLD && (_eLD.getComponent(cc.Sprite).enabled = p2);
  };
  _ctor.prototype.setTabSelectState = function (p1) {
    for (var _ePG = 0; _ePG < this.tabNode.children.length; _ePG++) {
      var _eRm = this.tabNode.children[_ePG];
      _eRm && (_eRm.getComponent(cc.Sprite).enabled = p1 == _ePG);
    }
  };
  _ctor.prototype.setProvinceRankListItems = function () {
    this.provinceRankData = $9GameData.GameData.serverRankData && $9GameData.GameData.serverRankData.provinceRank ? $9GameData.GameData.serverRankData.provinceRank : [];
    this.rankList.numItems = this.provinceRankData.length;
  };
  _ctor.prototype.setTotalRankListItems = function () {
    this.totalRankData = $9GameData.GameData.serverRankData && $9GameData.GameData.serverRankData.userRank ? $9GameData.GameData.serverRankData.userRank : [];
    this.rankList.numItems = this.totalRankData.length;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.RankPopup = exp_RankPopup;