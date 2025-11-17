Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameConfig = exports.AudioName = undefined;
exports.AudioName = {
  Bgm: "Bgm",
  ClickButton: "ClickButton",
  BottleUp: "BottleUp",
  BottleMove: "BottleMove",
  BottleCollected: "BottleCollected",
  BottleUnlock: "BottleUnlock",
  PackUp: "PackUp",
  Win: "Win",
  PourWater1: "PourWater1",
  PourWater2: "PourWater2",
  PourWater3: "PourWater3",
  PourWater4: "PourWater4"
};
var exp_GameConfig = function () {
  function _ctor() {}
  _ctor.version = "1.0.0";
  _ctor.adminUrlBase = "https://game-api.yigomob.com/api/";
  _ctor.backupAdminUrlBase = "https://gameby-api.yigomob.com/api/";
  _ctor.cdnUrl = "https://bzres.yigomob.com/cdn/LifeSimulation/";
  _ctor.isShowAD = true;
  _ctor.isShowADWx = true;
  _ctor.isDev = false;
  _ctor.isUseRemoteAvatar = false;
  _ctor.gmStatus = false;
  _ctor.logSwitch = true;
  _ctor.isShowEditScene = false;
  _ctor.isOpenADAbility = false;
  _ctor.videoTopics = ["开个大脑门"];
  _ctor.resUrlBase = "https://bzres.yigomob.com/goodEyeTT/levels/";
  _ctor.canCreateCloud = false;
  _ctor.platformConfig = {
    0: {
      appKey: "122f609cb2af11efa678525400c7192f",
      appId: "tta793d12e38a6f4be02",
      adConfig: {
        banner: [],
        video: ["2ajjemhli0e1ojdpnp"],
        gamePortalId: [],
        custom: [],
        interstitial: ["pkp753rmdo55icie99"]
      },
      shareConfig: [{}],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {
        0: "CONTENT552193282"
      }
    },
    1: {
      appKey: "b7f154d6a6ed11ef80fa525400c7192f",
      appId: "wxb3469091b7e3018d",
      adConfig: {
        banner: [""],
        video: ["adunit-37bf4a643fd5399b"],
        gamePortalId: [],
        custom: [],
        interstitial: []
      },
      shareConfig: [{
        title: "",
        templateId: "",
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    },
    2: {
      appKey: "b7f154d6a6ed11ef80fa525400c7192f",
      appId: "wxb3469091b7e3018d",
      adConfig: {
        banner: [],
        video: [],
        gamePortalId: [],
        custom: [],
        interstitial: []
      },
      shareConfig: [{
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    },
    3: {
      appKey: "122f609cb2af11efa678525400c7192f",
      appId: "tta793d12e38a6f4be02",
      adConfig: {
        banner: [],
        video: [],
        gamePortalId: [],
        custom: [],
        interstitial: []
      },
      shareConfig: [{
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    },
    4: {
      appKey: "23491b1cb0fc11ee820a525400c7192f",
      appId: "ks667940120281456006",
      adConfig: {
        banner: [],
        video: ["2300005242_01"],
        gamePortalId: [],
        custom: [],
        interstitial: []
      },
      shareConfig: [{
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    },
    5: {
      appKey: "22bdfc08a39b11eeb8bf525400c7192f",
      appId: "ks667940120281456006",
      adConfig: {
        banner: [],
        video: ["2300005242_01"],
        gamePortalId: [],
        custom: [],
        interstitial: []
      },
      shareConfig: [{
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    },
    6: {
      appKey: "267d45feeb4611ee9bc7525400c7192f",
      appId: "31640383",
      adConfig: {
        banner: [],
        video: ["1391346"],
        gamePortalId: [],
        custom: ["1391333"],
        interstitial: []
      },
      shareConfig: [{
        imageUrl: ""
      }],
      cloudEnvID: "",
      subscribeMessageTmplIdsConfig: {}
    }
  };
  return _ctor;
}();
exports.GameConfig = exp_GameConfig;