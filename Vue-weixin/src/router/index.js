import { createRouter, createWebHashHistory } from 'vue-router'
import WeiXinView from '../views/WeixinView.vue'
import LianxirenView from '../views/LianxirenView.vue'
import FaxianView from '../views/FaxianView.vue'
import WoView from '../views/WoView.vue'
import PengyouquanView from '@/views/PengyouquanView.vue'
import HomeView from '@/views/homeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: HomeView,
      children: [
        {
          path: '',
          name: '微信',
          component: WeiXinView,
        },
        {
          path: 'lianxiren',
          name: '联系人',
          component: LianxirenView,
        },
        {
          path: 'faxian',
          name: '发现',
          component: FaxianView,
        },
        {
          path: 'wo',
          name: '我',
          component: WoView,
        },
      ],
    },
    {
      path: '/pengyouquan',
      name: '朋友圈',
      component: PengyouquanView,
    },
  ],
})

export default router