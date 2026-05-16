var APP_DATA = {
  "scenes": [
    {
      "id": "0-livingroom_zone_1",
      "name": "Livingroom_zone_1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3676847824695617,
          "pitch": 0.048821506972830164,
          "rotation": 0,
          "target": "2-master_bedroom"
        },
        {
          "yaw": -0.07914602197063303,
          "pitch": 0.22771485038325778,
          "rotation": 3.141592653589793,
          "target": "1-livingroom_zone_2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-livingroom_zone_2",
      "name": "Livingroom_zone_2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5153793112996965,
          "pitch": 0.20379310854527155,
          "rotation": 3.141592653589793,
          "target": "0-livingroom_zone_1"
        },
        {
          "yaw": -0.42653779017508064,
          "pitch": 0.01509627969628724,
          "rotation": 4.71238898038469,
          "target": "2-master_bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-master_bedroom",
      "name": "Master_Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.864062734908451,
          "pitch": 0.09294409069979004,
          "rotation": 0,
          "target": "0-livingroom_zone_1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
