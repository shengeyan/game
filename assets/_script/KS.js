Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.KS = undefined;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9ToastManager = require("ToastManager");
var $9HttpUtils = require("HttpUtils");
var $9TimeUtils = require("TimeUtils");
var $9PlatformConfig = require("PlatformConfig");
var $9KSInterstitial = require("KSInterstitial");
var $9KSRecorder = require("KSRecorder");
var $9KSRewardVideo = require("KSRewardVideo");
var _0x4461ef = window.ks;
var exp_KS = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
    console.log("快手小游戏");
  }
  _ctor.prototype.setClipboardData = function () {};
  _ctor.prototype.getClipboardData = function () {};
  _ctor.prototype.addShortcut = function () {
    _0x4461ef.addShortcut({
      success() {
        $9ToastManager.ToastManager.getInstance().show("添加桌面成功！");
        $9GameData.GameData.isAddDesktop = true;
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_ADD_DESKTOP);
      },
      fail(p0) {
        console.log("addShortcut err: ", p0);
        $9ToastManager.ToastManager.getInstance().show("加桌面失败，请稍后再试！");
      }
    });
  };
  _ctor.prototype.bannerCreate = function () {};
  _ctor.prototype.bannerDestroy = function () {};
  _ctor.prototype.bannerHide = function () {};
  _ctor.prototype.bannerRefreshAD = function () {};
  _ctor.prototype.bannerShow = function () {};
  _ctor.prototype.bannerTempHide = function () {};
  _ctor.prototype.bannerTempShow = function () {};
  _ctor.prototype.checkSession = function (p0) {
    var _RD = this;
    _0x4461ef.checkSession({
      success() {
        console.log("session 未过期");
        p0(true);
      },
      fail() {
        console.log("session 已过期，需要重新登录");
        _0x4461ef.login({
          success(p1) {
            var _Xd = $9GameUser.GameUser.getInstance();
            console.log("登录成功", p1);
            if ("" != _Xd.openid && _Xd.sendLoginEvent) {
              p0(true);
            } else {
              $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/ksLogin", null, {
                appkey: _RD.platformConfig.appKey,
                code: p1.code
              }, true, function (p2, p3) {
                console.info("checkSession:  ", p1.code, p2, p3);
                _Xd.sendLoginEvent = true;
                if (p2) {
                  _Xd.openid = p3.data.open_id;
                  _Xd.unionId = p3.data.union_id;
                }
                _RD.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_LOGIN);
                p0(true);
              });
            }
          },
          fail(p1) {
            console.log("登录失败", p1);
            p0(false);
          }
        });
      }
    });
  };
  _ctor.prototype.createUserInfoButton = function (p0) {
    var _buA = this;
    this.getAuth().then(function () {
      _buA.getUserInfo();
      p0 && p0(2);
    }).catch(function () {
      console.log("授权失败");
      p0 && p0(0);
    });
  };
  _ctor.prototype.getAuth = function () {
    return new Promise(function (p0, p1) {
      _0x4461ef.getSetting({
        success(p2) {
          if (p2.authSetting["scope.userInfo"]) {
            console.log("已授权");
            return void p0("");
          }
          _0x4461ef.authorize({
            scope: "scope.userInfo",
            success(p3) {
              console.log("authorize调用成功:", p3);
              p0("");
            },
            fail(p3) {
              console.log("authorize调用失败:", p3);
              p1();
            }
          });
        },
        fail(p2) {
          console.warn("getSetting fail:", p2);
          p1();
        }
      });
    }).then(function () {
      return Promise.resolve("");
    }).catch(function () {
      return Promise.reject();
    });
  };
  _ctor.prototype.getUserInfo = function () {
    var _bSW = $9GameUser.GameUser.getInstance();
    "" == _bSW.userName && _0x4461ef.getUserInfo({
      success(p0) {
        _bSW.userName = p0.userInfo.nickName;
        _bSW.userIcon = p0.userInfo.avatarUrl;
      },
      fail(p0) {
        console.log("getUserInfo 调用失败", p0.errMsg);
      }
    });
  };
  _ctor.prototype.addCommonUse = function () {
    _0x4461ef.addCommonUse({
      success() {
        console.info("设为常用成功");
        $9GameData.GameData.isAddCommonUse = true;
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_ADD_SIDEBAR);
      },
      fail(p0) {
        if (-10005 === p0.code) {
          console.info("暂不支持该功能");
        } else {
          console.info("设为常用失败", p0.msg);
        }
      }
    });
  };
  _ctor.prototype.getStorageSync = function (p0) {
    try {
      return _0x4461ef.getStorageSync(p0);
    } catch (_0x3e572c) {
      console.log("getStorageSync调用失败");
      return null;
    }
  };
  _ctor.prototype.checkCommonUse = function () {
    _0x4461ef.checkCommonUse({
      success(p0) {
        console.info("设为常用查询结果为：" + p0.isCommonUse);
        $9GameData.GameData.isAddCommonUse = p0.isCommonUse;
      },
      fail(p0) {
        if (-10005 === p0.code) {
          console.info("暂不支持该功能");
        } else {
          console.info("设为常用查询失败", p0.msg);
        }
      }
    });
    _0x4461ef.checkShortcut({
      success(p0) {
        console.info("是否已添加快捷方式", p0.installed);
        $9GameData.GameData.isAddDesktop = p0.installed;
      },
      fail(p0) {
        if (-10005 === p0.code) {
          console.info("暂不支持该功能");
        } else {
          console.info("检查快捷方式失败", p0.msg);
        }
      }
    });
    _0x4461ef.checkSliderBarIsAvailable({
      success(p0) {
        $9GameData.GameData.ksIsAvailable = p0.available;
        console.info("侧边栏调用", p0);
      },
      fail(p0) {
        console.info("侧边栏调用失败", p0);
      }
    });
  };
  _ctor.prototype.init = function () {
    console.log("快手小游戏 init");
    $9KSRecorder.KSRecorder.getInstance().initGameRecorderManager();
    this._initParam();
    this._initNetworkType();
    this._initLaunchOptions();
    this._initEvent();
    this.checkCommonUse();
    this._login();
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.KSMiniGame];
    this.launchOptions = _0x4461ef.getLaunchOptionsSync();
    this.systemInfo = _0x4461ef.getSystemInfoSync();
    $9GameData.GameData.safeAreaY = this.systemInfo.safeArea.top;
    $9GameData.GameData.isLaunchFromTTSidebarCard = "sidebar_new" == this.launchOptions.from;
    $9KSRewardVideo.KSRewardVideo.getInstance().create(this.platformConfig.adConfig.video[0], function () {});
    console.log("launchOptions: ", this.launchOptions);
    console.log("systemInfo: ", this.systemInfo);
  };
  _ctor.prototype._initNetworkType = function () {
    var _deZ = this;
    return new Promise(function (p0) {
      _0x4461ef.getNetworkType({
        success(p1) {
          console.log("networkType =====>>>>> " + p1.networkType);
          _deZ.networkType = p1.networkType;
          if ("none" == _deZ.networkType) {
            $9ToastManager.ToastManager.getInstance().show("网络异常，请检查网络!");
            p0(false);
          } else {
            p0(true);
          }
        },
        fail(p1) {
          console.log("getNetworkType调用失败", p1);
          p0(false);
        }
      });
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _dsY = this.launchOptions.query;
    var _dtU = this.launchOptions.scene;
    if (null != _dsY) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _dwJ = _dsY.callback;
        null != _dwJ && "" != _dwJ && ($9GameUser.GameUser.getInstance().clickId = _dwJ);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _dBb = _dsY.aid;
        null != _dBb && "" != _dBb && ($9GameUser.GameUser.getInstance().projectId = _dBb);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _dFs = _dsY.cid;
        null != _dFs && "" != _dFs && ($9GameUser.GameUser.getInstance().promotionId = _dFs);
      }
      if ("" == $9GameUser.GameUser.getInstance().campaignId) {
        var _dJK = _dsY.campaign_id;
        null != _dJK && "" != _dJK && ($9GameUser.GameUser.getInstance().campaignId = _dJK);
      }
      if ("" == $9GameUser.GameUser.getInstance().unitId) {
        var _dOf = _dsY.unit_id;
        null != _dOf && "" != _dOf && ($9GameUser.GameUser.getInstance().unitId = _dOf);
      }
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = _dtU);
    _0x4461ef.isLaunchFromShortcut() && ($9GameData.GameData.isDesktopEnter = true);
  };
  _ctor.prototype._initEvent = function () {
    var _dWj = this;
    _0x4461ef.onShow(function (p0) {
      console.log("onShow", p0, $9SysData.SysData.getInstance().playRewardVideoAd);
      $9GameData.GameData.isLaunchFromTTSidebarCard = "sidebar_new" == p0.from;
      if ($9SysData.SysData.getInstance().sharing) {
        $9SysData.SysData.getInstance().sharing = false;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GET_TIPS_BY_SHARE, (new Date().getTime() - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3);
      }
      $9SysData.SysData.getInstance().playRewardVideoAd || (_dWj.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
    });
    _0x4461ef.onHide(function (p0) {
      console.log("onHide", p0, $9SysData.SysData.getInstance().playRewardVideoAd);
      !$9SysData.SysData.getInstance().playRewardVideoAd && _dWj.startTime > 0 && _dWj.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _dWj.startTime) / 1e3));
    });
  };
  _ctor.prototype._login = function () {
    var _esP = this;
    this.checkSession(function () {
      _esP.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
    });
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    $9KSInterstitial.KSInterstitial.getInstance().show(this.platformConfig.adConfig.interstitial[p0], p1);
  };
  _ctor.prototype.onFavoriteStateChange = function () {};
  _ctor.prototype.recorderPause = function () {
    $9KSRecorder.KSRecorder.getInstance().pause();
  };
  _ctor.prototype.recorderResume = function () {
    $9KSRecorder.KSRecorder.getInstance().resume();
  };
  _ctor.prototype.recorderStart = function () {
    $9KSRecorder.KSRecorder.getInstance().start();
  };
  _ctor.prototype.recorderStop = function () {
    $9KSRecorder.KSRecorder.getInstance().stop();
  };
  _ctor.prototype.createVideo = function (p0) {
    undefined === p0 && (p0 = 0);
    $9KSRewardVideo.KSRewardVideo.getInstance().create(this.platformConfig.adConfig.video[p0], null);
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1) {
    var _ePi = this;
    undefined === p1 && (p1 = 0);
    this._initNetworkType().then(function (p2) {
      p2 && $9KSRewardVideo.KSRewardVideo.getInstance().playVideo(_ePi.platformConfig.adConfig.video[p1], p0);
    });
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    p1 && p1.time && (p2 = p1.time);
    var _eXA = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      app_channel: "kuaishou",
      app_init_channel: "kuaishou",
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
      scene_id_2: this.launchOptions.scene,
      ksCampaignId: $9GameUser.GameUser.getInstance().campaignId,
      ksUnitId: $9GameUser.GameUser.getInstance().unitId
    };
    console.info("sendEvent >>>>>>>>>> ", p0, p1, _eXA);
    $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/event", null, _eXA, true, function (p3, p4) {
      console.info("sendEvent >>>>>>>>>> ", p3, p4);
    });
  };
  _ctor.prototype.setStorageSync = function (p0, p1) {
    try {
      return _0x4461ef.setStorageSync(p0, p1);
    } catch (_0x3bcfbd) {
      console.log("getStorageSync调用失败");
      return null;
    }
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    var _fHZ = {};
    if (p0) {
      p0.templateId && (_fHZ.templateId = p0.templateId);
      p0.query && (_fHZ.query = p0.query);
      p0.success && (_fHZ.success = p0.success);
      p0.fail && (_fHZ.fail = p0.fail);
    }
    _0x4461ef.shareAppMessage && _0x4461ef.shareAppMessage(_fHZ);
  };
  _ctor.prototype.shareAppMessageByVideo = function (p0) {
    $9KSRecorder.KSRecorder.getInstance().shareAppMessage(p0);
  };
  _ctor.prototype.showFavoriteGuide = function () {};
  _ctor.prototype.updateVersion = function () {};
  _ctor.prototype.getCloudStorageSync = function () {
    cc.log("Web getCloudStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.setCloudStorageSync = function () {
    cc.log("Web setCloudStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    undefined === p0 && (p0 = []);
    cc.log("KS requestSubscribeMessages======>>>>>>>>>>>>>>>>>>", p0);
  };
  _ctor.prototype.vibrateShort = function () {
    _0x4461ef.vibrateShort();
  };
  _ctor.prototype.vibrateLong = function () {
    _0x4461ef.vibrateLong();
  };
  return _ctor;
}();
exports.KS = exp_KS;