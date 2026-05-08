// 列表静态数据
export const listStaticData = [
  {
    id: 1,
    type: '一般',
    iconName: 'burstIcon',
    title: '两车事故',
    position: 'RCNZK0+143',
    status: '终报',
    time: '2023-07-10 18:00:00',
    result: '地道恢复正常通行状态'
  },
  {
    id: 2,
    type: '一般',
    iconName: 'burstIcon',
    title: '两车事故',
    position: 'RCNZK0+143',
    status: '终报',
    time: '2023-07-04 13:31:00',
    result: '地道恢复正常通行状态'
  },
  {
    id: 3,
    type: '一般',
    iconName: 'burstIcon',
    title: '两车事故',
    position: 'RCNZK0+143',
    status: '终报',
    time: '2023-05-05 19:19:42',
    result: '牵引将前车拖离事故现场,后车自行离开，地道恢复正常通行状态'
  },
  {
    id: 4,
    type: '一般',
    iconName: 'burstIcon',
    title: '两车事故',
    position: 'RCNZK0+143',
    status: '终报',
    time: '2023-03-23 16:14:39',
    result: '事故车辆自行驶离，地道恢复正常通行状态'
  }
]
// 事件详情静态数据
export const detailStaticData = [
  {
    id: 1,
    eventList: [
      {
        title: '首报',
        startTime: '2023-07-10 18:00:00',
        eventType: '两车事故',
        eventLevel: '一般',
        eventPosition: 'RCNZK0+143',
        road: '应急车道',
        goods: '无',
        eventDescription: '浦东大道地道荣城路匝道进口01（RCNZK0+143），18点03分发生两车事故；事故无人员伤亡，无设施设备损坏',
        imgs: ['startEvent1.png']
      },

      {
        title: '终报',
        eventDescription:
          '2023年7月10日18:00荣城路匝道进口处发生两车事故，之后两车停在荣成路匝道口应急车道处理交通事故；中控通知北线荣城路牵引前往事故现场进行处置；18:01中控通知交警事故地点和现场情况；经牵引询问两车均可自行离开；18:03事故车被荣城路牵引从银城中路匝道带离现场；18:04地道恢复正常通行。',
        imgs: ['stopEvent1.png']
      }
    ]
  },
  {
    id: 2,
    eventList: [
      {
        title: '首报',
        startTime: '2023-07-04 13:31:00',
        eventType: '两车事故',
        eventLevel: '一般',
        eventPosition: 'RCNZK0+143',
        road: '应急车道',
        goods: '无',
        eventDescription: '浦东大道地道北线RCNZK0+143，13点31分发生两车事故；事故无人员伤亡，无设施设备损坏',
        imgs: ['startEvent2.png']
      },
      {
        title: '终报',
        eventDescription:
          '13:31发现两辆事故车辆在龙门架外面发生事故，停在我们荣成路匝道应急车道处理交通事故，中控同时告知交警及牵引；13:33荣成路牵引到达现场询问，两车都能自行离开，要等交警过来处理问题。13:41交警到达现场处置事故。13：54交警处理完事故两车自行离开。荣成路匝道恢复正常通行。',
        imgs: ['stopEvent2.png']
      }
    ]
  },
  {
    id: 3,
    eventList: [
      {
        title: '首报',
        startTime: '2023-05-05 19:19:42',
        eventType: '两车事故',
        eventLevel: '一般',
        eventPosition: 'RCNZK0+143',
        road: '1车道',
        goods: '无',
        eventDescription: '浦东大道地道RCNZK0+143，19点20分发生两车事故事故；事故无人员伤亡，无设施设备损坏',
        imgs: ['startEvent3.png']
      },

      {
        title: '终报',
        eventDescription: `浦东北线荣城路进口球机01(RCLJKK0+143)处第一车道发生两车事故;19:20中控通知北线荣城路牵引前往现场进行处置; 
19:21中控开启广播;
19:22中控通知交警事故地点和现场情况;
19:25牵引到达事故现场,进行事故处置;
19:31牵引将前车拖离事故现场,后车自行离开`,
        imgs: ['stopEvent3.png']
      }
    ]
  },
  {
    id: 4,
    eventList: [
      {
        title: '首报',
        startTime: '2023-03-23 16:14:39',
        eventType: '两车事故',
        eventLevel: '一般',
        eventPosition: 'RCNZK0+143',
        road: '2车道',
        goods: '无',
        eventDescription: '浦东大道地道RCNZK0+143，16点16分发生两车事故；事故无人员伤亡，无设施设备损坏',
        imgs: []
      },

      {
        title: '终报',
        eventDescription:
          '16:16分有两辆车停在荣成路匝道应急车道处，同时荣成路牵引驾驶员下车询问，2车是在外面路段发生两车碰擦事故，停在我们应急车道上处理事故，牵引人员已将他们劝离我们地道区域处理事故。16:17事故车辆自行驶离，地道恢复正常。',
        imgs: []
      }
    ]
  }
]
