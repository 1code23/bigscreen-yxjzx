import useContextMenuStore from './modules/contextMenu.js'// Common Store
import useDictionary from './modules/dictionary.js'
import useMenuStore from './modules/menu.js'// Common Store
import useCesiumStore from './modules/screenCesium.js'// Common Store
import useScreenComWindowStore from './modules/screenComWindow.js'
import useScreenDataStore from './modules/screenData.js'
import useScreenDiseasePageStore from './modules/screenDiseasePage.js'
import useBimrunShow from './modules/screenMap/bimrunShow.js'
import useCarAnimationStore from './modules/screenMap/carAnimation.js'
import useScreenMapPoint from './modules/screenMap/screenMapPoint.js'
import useScreenOverView from './modules/screenOverView.js'
import useScreenPageStore from './modules/screenPage.js'
import useScreenPopWindowStore from './modules/screenPopWindow.js'
import useStoreDemo from './modules/storeDemo.js'
import useUser from './modules/user.js'
import useScreenWaterPageStore from './modules/waterPage.js'

const useStore = () => ({
  storeScreenPopWindowData: useScreenPopWindowStore(),
  storeScreenComWindowData: useScreenComWindowStore(),
  screen: useScreenPageStore(),
  storeDemo: useStoreDemo(),
  storeBimrunShow: useBimrunShow(),
  storeDictionary: useDictionary(),
  storeAnimation: useCarAnimationStore(),
  storeWaterData: useScreenWaterPageStore(),
  storeScreenData: useScreenDataStore(),
  storeScreenMapPoint: useScreenMapPoint(),
  storeScreenDiseasePageStore: useScreenDiseasePageStore(),
  storeScreenOverView: useScreenOverView(),
  storeUser: useUser(),

  storeCesium: useCesiumStore(),
  menu: useMenuStore(),
  contextMenu: useContextMenuStore()
})
export default useStore
