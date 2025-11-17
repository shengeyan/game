var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BL = undefined;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9ToastManager = require("ToastManager");
var $9HttpUtils = require("HttpUtils");
var $9RandomUtils = require("RandomUtils");
var $9TimeUtils = require("TimeUtils");
var $9PlatformConfig = require("PlatformConfig");
var $9BLRewardVideo = require("BLRewardVideo");
var _0x53ca02 = window.bl;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_BL = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
    this.cfgIndex = 0;
    this.shareConfigs = null;
    console.log("bilibili小游戏");
  }
  _ctor.prototype.setClipboardData = function (p0) {
    console.log("setClipboardData=>>>>>>>>>>>>>>>>>>>>>>");
    _0x53ca02.setClipboardData({
      data: p0,
      success() {
        $9ToastManager.ToastManager.getInstance().show("已复制到剪切板");
        console.log("setClipboardData调用成功");
      },
      fail() {
        console.log("setClipboardData调用失败");
      }
    });
  };
  _ctor.prototype.getClipboardData = function () {
    _0x53ca02.getClipboardData({
      success(p0) {
        console.log("" + p0.data);
      },
      fail() {
        console.log("getClipboardData调用失败");
      }
    });
  };
  _ctor.prototype.init = function () {
    console.log("bilibili小游戏 init");
    this._initEvent();
    this._initParam();
    this._initNetworkType();
    this._initLaunchOptions();
    this._login();
    this.checkCommonUse();
    this._checkSidebar();
    this.updateVersion();
    $9BLRewardVideo.BLRewardVideo.getInstance().create(this.platformConfig.adConfig.video[0]);
    this.reportScene();
  };
  _ctor.prototype.reportScene = function () {
    _0x53ca02.reportScene({
      sceneId: 7,
      success(p0) {
        console.log("reportScene=====success>>>>>", p0);
      },
      fail(p0) {
        console.log("reportScene======fail>>>>>>>", p0);
      }
    });
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.BLMiniGame];
    this.launchOptions = _0x53ca02.getLaunchOptionsSync();
    this.systemInfo = _0x53ca02.getSystemInfoSync();
    $9GameData.GameData.safeAreaY = this.systemInfo.safeArea.top;
    console.log("launchOptions: ", this.launchOptions);
    console.log("systemInfo: ", this.systemInfo);
    console.log("this.platformConfig: ", this.platformConfig);
    var _bDM = this.launchOptions.scene;
    if ("021036" == _bDM) {
      console.log("侧边从侧边栏进入，发送奖励 游戏", _bDM);
      $9GameData.GameData.isLaunchFromTTSidebarCard = true;
    } else if ("10002" == _bDM) {
      console.log("侧桌面进入，发送奖励 游戏", _bDM), $9GameData.GameData.isDesktopEnter = true;
    }
  };
  _ctor.prototype._initNetworkType = function () {
    var _bLw = this;
    _0x53ca02.getNetworkType({
      success(p0) {
        console.log("networkType =====>>>>> " + p0.networkType);
        _bLw.networkType = p0.networkType;
      },
      fail(p0) {
        console.log("getNetworkType调用失败", p0);
      }
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _bTg = this.launchOptions.query;
    var _bUc = this.launchOptions.scene;
    if (null != _bTg) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _bWR = _bTg.callback;
        null != _bWR && "" != _bWR && ($9GameUser.GameUser.getInstance().clickId = _bWR);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _cbj = _bTg.aid;
        null != _cbj && "" != _cbj && ($9GameUser.GameUser.getInstance().projectId = _cbj);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _cfA = _bTg.cid;
        null != _cfA && "" != _cfA && ($9GameUser.GameUser.getInstance().promotionId = _cfA);
      }
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = _bUc);
  };
  _ctor.prototype._initEvent = function () {
    var _clX = this;
    _0x53ca02.onShow(function (p0) {
      console.log("onShow", p0.query, p0, $9SysData.SysData.getInstance().playRewardVideoAd);
      var _cpB = p0.scene;
      if ("021036" == _cpB) {
        console.log("侧边从侧边栏进入，发送奖励 游戏", _cpB);
        $9GameData.GameData.isLaunchFromTTSidebarCard = true;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GAME_SHOW);
      } else if ("10002" == _cpB) {
        console.log("侧桌面进入，发送奖励 游戏", _cpB), $9GameData.GameData.isDesktopEnter = true;
      }
      if ($9SysData.SysData.getInstance().sharing) {
        $9SysData.SysData.getInstance().sharing = false;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GET_TIPS_BY_SHARE, (new Date().getTime() - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3);
      }
      $9SysData.SysData.getInstance().playRewardVideoAd || (_clX.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
    });
    _0x53ca02.onHide(function (p0) {
      console.log("onHide", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      !$9SysData.SysData.getInstance().playRewardVideoAd && _clX.startTime > 0 && _clX.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _clX.startTime) / 1e3));
    });
  };
  _ctor.prototype._login = function () {
    var _cPN = this;
    _0x53ca02.launchSuccess();
    this.checkSession(function () {
      _cPN.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
    });
  };
  _ctor.prototype.checkSession = function (p0) {
    var _cUC = this;
    console.log("session 已过期，需要重新登录");
    _0x53ca02.login({
      success(p1) {
        var _cWY = $9GameUser.GameUser.getInstance();
        console.log("登录成功", p1);
        "" == _cWY.userName && _0x53ca02.getUserInfo({
          success(p2) {
            console.log("getUserInfo 调用成功", p2.userInfo);
            _cWY.userName = p2.userInfo.nickName;
            _cWY.userIcon = p2.userInfo.avatarUrl;
          },
          fail(p2) {
            console.log("getUserInfo 调用失败", p2.errMsg);
          }
        });
        $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/bilibiliLogin", null, {
          appkey: _cUC.platformConfig.appKey,
          code: p1.code
        }, true, function (p2, p3) {
          console.info("checkSession:  ", p1.code, p2, p3);
          _cWY.sendLoginEvent = true;
          if (p2 && p3.data) {
            _cWY.openid = p3.data.open_id;
            _cWY.unionId = p3.data.union_id;
          }
          _cUC.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_LOGIN);
          p0(true);
        });
      },
      fail(p1) {
        console.log("登录失败", p1);
        p0(false);
      }
    });
  };
  _ctor.prototype._checkSidebar = function () {
    _0x53ca02.checkScene && _0x53ca02.checkScene({
      scene: "sidebar",
      success(p0) {
        console.log("check scene success: ", p0.isExist);
        $9GameData.GameData.isSidebarCardScene = p0.isExist;
      },
      fail(p0) {
        console.log("check scene fail:", p0);
      }
    });
  };
  _ctor.prototype.navigateToScene = function () {
    _0x53ca02.navigateToScene({
      scene: "sidebar",
      success() {
        console.log("侧边栏跳转成功");
      },
      fail() {
        console.log("侧边栏跳转失败");
      }
    });
  };
  _ctor.prototype.updateVersion = function () {
    if (_0x53ca02 && _0x53ca02.getUpdateManager) {
      var _dLJ = _0x53ca02.getUpdateManager();
      _dLJ.onCheckForUpdate(function (p0) {
        if (p0.hasUpdate) {
          _dLJ.onUpdateReady(function () {
            _0x53ca02.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启应用？",
              success(p1) {
                p1.confirm && _dLJ.applyUpdate();
              }
            });
          });
          _dLJ.onUpdateFailed(function () {
            _0x53ca02.showModal({
              title: "发现新版本",
              content: "请删除当前小程序，重新搜索打开..."
            });
          });
        }
      });
    }
  };
  _ctor.prototype.getShareConfig = function () {
    var _eak = this;
    $9HttpUtils.HttpUtils.doGet($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/shareConfig", null, {
      appkey: this.platformConfig.appKey
    }, true, function (p0, p1) {
      console.info("getShareConfig =====>>>>> ", p1 && p1.data.config);
      var _egj = [];
      p1 && p1.data && p1.data.config && (_egj = p1.data.config);
      console.info("shareConfigs =====>>>>> ", _egj);
      if (_egj.length > 0) {
        _eak.shareConfigs = _egj;
        _eak.cfgIndex = $9RandomUtils.RandomUtils.randInt(0, _egj.length - 1);
        _eak._onShareAppMessage();
      }
    });
  };
  _ctor.prototype._onShareAppMessage = function () {
    var _epA = this.shareConfigs[this.cfgIndex];
    var _eqE = _epA.title;
    var _err = _epA.templateId;
    var _esj = _epA.imageUrl;
    var _esZ = _epA.desc;
    _0x53ca02.onShareAppMessage(function () {
      console.info("用户点击了“转发”按钮ShareAppMessage =====>>>>> ", _epA);
      return {
        title: _eqE,
        templateId: _err,
        imageUrl: _esj,
        subTitle: _esZ || "",
        query: ""
      };
    });
    _0x53ca02.showShareMenu({
      withShareTicket: true
    });
  };
  _ctor.prototype.createVideo = function (p0) {
    undefined === p0 && (p0 = 0);
    $9BLRewardVideo.BLRewardVideo.getInstance().create(this.platformConfig.adConfig.video[p0]);
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1, p2) {
    undefined === p1 && (p1 = 0);
    $9BLRewardVideo.BLRewardVideo.getInstance().playVideo(this.platformConfig.adConfig.video[p1], p0, p2);
  };
  _ctor.prototype.interstitialShow = function () {};
  _ctor.prototype.bannerCreate = function () {};
  _ctor.prototype.bannerRefreshAD = function () {};
  _ctor.prototype.bannerDestroy = function () {};
  _ctor.prototype.bannerShow = function () {};
  _ctor.prototype.bannerHide = function () {};
  _ctor.prototype.bannerTempHide = function () {};
  _ctor.prototype.bannerTempShow = function () {};
  _ctor.prototype.recorderStart = function () {};
  _ctor.prototype.recorderStop = function () {};
  _ctor.prototype.recorderPause = function () {};
  _ctor.prototype.recorderResume = function () {};
  _ctor.prototype.shareAppMessageByVideo = function () {};
  _ctor.prototype.shareAppMessage = function (p0) {
    console.log("开始分享");
    var _faA = {
      success() {
        console.log("分享成功");
        p0 && p0.success && p0.success();
        $9ToastManager.ToastManager.getInstance().show("分享成功");
      },
      fail(p1) {
        console.log("分享失败", p1);
        p0 && p0.fail && p0.fail();
      },
      onComplete() {
        p0 && p0.complete && p0.complete();
      }
    };
    p0 && p0.channel && (_faA.channel = p0.channel);
    p0 && p0.query && (_faA.query = p0.query);
    p0 && p0.title && (_faA.title = p0.title);
    p0 && p0.desc && (_faA.biliContent = p0.desc);
    p0 && p0.imageUrl && (_faA.imageUrl = p0.imageUrl);
    _0x53ca02.shareAppMessage && _0x53ca02.shareAppMessage(_faA);
  };
  _ctor.prototype.showFavoriteGuide = function () {};
  _ctor.prototype.onFavoriteStateChange = function () {};
  _ctor.prototype.addShortcut = function () {
    _0x53ca02.addShortcut({
      success() {
        $9ToastManager.ToastManager.getInstance().show("添加桌面成功！");
        $9GameData.GameData.isAddDesktop = true;
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_ADD_DESKTOP);
      },
      fail() {
        $9ToastManager.ToastManager.getInstance().show("加桌面失败，请稍后再试！");
      }
    });
  };
  _ctor.prototype.checkCommonUse = function () {
    _0x53ca02.checkShortcut({
      success(p0) {
        console.log("检查快捷方式", p0.status);
      },
      fail(p0) {
        console.log("检查快捷方式失败", p0.errMsg);
      }
    });
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    p1 && p1.time && (p2 = p1.time);
    var _fLC = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      app_channel: "bilibili",
      app_init_channel: "bilibili",
      host_app_name: this.systemInfo.appName,
      sdk_version: this.systemInfo.SDKVersion,
      os_version: this.systemInfo.system,
      brand: this.systemInfo.brand,
      device_model: this.systemInfo.model,
      network_type: this.networkType,
      os_type: this.systemInfo.platform,
      event_time: $9TimeUtils.TimeUtils.formatDate(new Date()),
      install_time: $9GameUser.GameUser.getInstance().installTime,
      event_id: p0,
      event_param: p1,
      duration: p2,
      openid: $9GameUser.GameUser.getInstance().openid,
      unionid: $9GameUser.GameUser.getInstance().unionId,
      clickid: $9GameUser.GameUser.getInstance().clickId,
      projectid: $9GameUser.GameUser.getInstance().projectId,
      promotionid: $9GameUser.GameUser.getInstance().promotionId,
      scene_id: $9GameUser.GameUser.getInstance().sceneId,
      scene_id_2: this.launchOptions.scene
    };
    console.info("sendEvent >>>>>>>>>> ", p0, p1, _fLC);
    $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/event", null, _fLC, true, function (p3, p4) {
      console.info("sendEvent >>>>>>>>>> ", p3, p4);
    });
  };
  _ctor.prototype.getStorageSync = function (p0) {
    try {
      return _0x53ca02.getStorageSync(p0);
    } catch (_0x36b671) {
      console.log("getStorageSync调用失败");
      return null;
    }
  };
  _ctor.prototype.setStorageSync = function (p0, p1) {
    try {
      _0x53ca02.setStorageSync(p0, p1);
    } catch (_0x1ecfc1) {
      console.log("setStorageSync调用失败");
    }
  };
  _ctor.prototype.getCloudStorageSync = function () {};
  _ctor.prototype.setCloudStorageSync = function () {};
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    undefined === p0 && (p0 = []);
  };
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.vibrateShort = function () {};
  _ctor.prototype.vibrateLong = function () {};
  return cc__decorate([ccp_ccclass], _ctor);
}();
exports.BL = exp_BL;