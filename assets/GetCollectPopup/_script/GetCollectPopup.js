var _0x5e3edd2;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GetCollectPopup = undefined;
var $9AudioManager = require("AudioManager");
var $9BasePopup = require("BasePopup");
var $9List = require("List");
var $9NodeUtils = require("NodeUtils");
var $9GameConfig = require("GameConfig");
var $9CollectData = require("CollectData");
var $9GameUser = require("GameUser");
var $9GetCollectItem = require("GetCollectItem");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GetCollectPopup = function (p0) {
  function _ctor() {
    var _cFe = null !== p0 && p0.apply(this, arguments) || this;
    _cFe.backgroundNode = null;
    _cFe.contentNode = null;
    _cFe.centerNode = null;
    _cFe.btnCollect = null;
    _cFe.listView = null;
    _cFe.flyNode = null;
    _cFe.colletList = [];
    _cFe.closeCallback = null;
    return _cFe;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.backgroundNode = $9NodeUtils.NodeUtils.getChild('background', this.node);
    this.contentNode = $9NodeUtils.NodeUtils.getChild("content", this.node);
    this.centerNode = $9NodeUtils.NodeUtils.getChild("center", this.contentNode);
    this.btnCollect = $9NodeUtils.NodeUtils.getChild("center/btnCollect", this.contentNode);
    this.listView = $9NodeUtils.NodeUtils.getChild("center/ScrollView", this.contentNode).getComponent($9List.default);
    this.flyNode = $9NodeUtils.NodeUtils.getChild("fly", this.contentNode);
    $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.PackUp);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {};
  _ctor.prototype.init = function (p1) {
    var _diF = this;
    this.closeCallback = p1 && p1.closeCallback;
    this.scheduleOnce(function () {
      $9GameUser.GameUser.getInstance().collectLevel = $9GameUser.GameUser.getInstance().currentLevel;
      _diF.closeCallback && _diF.closeCallback();
      _diF.hide();
    }, 0.5);
  };
  _ctor.prototype.onListLevelRender = function (p1, p2) {
    p1.getComponent($9GetCollectItem.GetCollectItem).initData(this.colletList[p2].name);
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    var _duy = [];
    var _duY = $9GameUser.GameUser.getInstance().collectLevel;
    var _dwp = $9GameUser.GameUser.getInstance().currentLevel;
    if (!(_duY >= _dwp)) {
      var _dyv = null;
      for (var _dze = _duY; _dze < _dwp; _dze++) {
        if (_dze % 2 == 0) {
          _dyv = $9CollectData.Collect_TianPin;
          _dze / 2 && _duy.push(_dyv[_dze / 2 - 1]);
        } else {
          _dyv = $9CollectData.Collect_NaiCha;
          _duy.push(_dyv[(_dze - 1) / 2]);
        }
      }
      this.colletList = _duy;
      this.colletList.length > 4 && (this.listView.numItems = _duy.length);
      this.createFlyItem();
    }
  };
  _ctor.prototype.createFlyItem = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var _dLY;
      var _dMv;
      var _dMS;
      return cc__generator(this, function () {
        if (0 == this.colletList.length) {
          return [2];
        }
        for (_dLY = 0; _dLY < 4; _dLY++) {
          _dMv = this.colletList[_dLY];
          _dMS = this.flyNode.children[_dLY];
          if (_dMv) {
            if (1 == this.colletList.length) {
              _dMS.setPosition(0, 0), _dMS.setScale(1.5);
            } else {
              2 == this.colletList.length && _dMS.setPosition(_dMS.position.x, 0);
            }
            _dMS.getComponent($9GetCollectItem.GetCollectItem).initData(_dMv.name);
          } else {
            _dMS.active = false;
          }
        }
        this.flyNode.active = !(this.colletList.length > 4);
        return [2];
      });
    });
  };
  _ctor.prototype.playFlyAction = function () {
    var _eeZ = this;
    this.backgroundNode.active = false;
    this.centerNode.active = false;
    this.flyNode.active = true;
    var _ehL = cc.find("Canvas/btnCollect");
    if (_ehL) {
      var _ejk = [];
      var _ejM = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(_ehL, this.flyNode);
      var _elC = function _0x12cb87(p1) {
        var _emI = _exf.flyNode.children[p1];
        if (0 == _emI.active) {
          return "continue";
        }
        _ejk.push(new Promise(function (p2) {
          cc.tween(_emI).delay(0.2 * p1).parallel(cc.tween(_emI).to(0.3, {
            position: cc.v3(_ejM.x, _ejM.y, 0)
          }), cc.tween(_emI).to(0.3, {
            scale: 0
          })).call(function () {
            p2(true);
          }).start();
        }));
      };
      var _exf = this;
      for (var _exO = 0; _exO < this.flyNode.children.length; _exO++) {
        _elC(_exO);
      }
      Promise.all(_ejk).then(function () {
        _eeZ.hide();
      });
    } else {
      this.hide();
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.GetCollectPopup = exp_GetCollectPopup;