<template>
  <el-menu default-active="1" class="menu-style" @open="handleOpen" @close="handleClose" :collapse="isCollapse">
    <div class="brand">
      <el-image :src="iconUrl" style="width: 40px; height: 40px; margin: auto" />
      <div class="info-card" v-show="!isCollapse">
        <h1 class="brad-title">心理健康助手</h1>
        <p class="brand-subtitle">管理后台</p>
      </div>
    </div>
    <el-menu-item @click="handleMenuClick(menu.path)" v-for="menu in menuItems" :key="menu.path" :index="menu.path">
      <el-icon>
        <component :is="menu.meta.icon" />
      </el-icon>
      <span>{{ menu.meta.title }}</span>
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="js">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAdminStore } from "@/stores/admin.js";
// 获取菜单项数据,从路由配置中提取
const router = useRouter();
const menuItems = router.options.routes[0].children;
// 获取图标URL,防止打包后路径错误
const iconUrl = new URL("../assets/hero.png", import.meta.url).href;

const isCollapse = computed(() => useAdminStore().isCollapse);

const handleMenuClick = (key) => {
  console.log("Menu item clicked:", key);
  const newUrl = `${router.options.routes[0].path}/${key}`;
  console.log(newUrl);
  router.push(newUrl);
};
const handleOpen = () => { };
const handleClose = () => { };
</script>

<style lang="scss">
.menu-style {
  height: 100%;

  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    background-color: #fff;
    border-bottom: #e5e7eb 1px solid;

    .info-card {
      .brad-title {
        font-size: 20px;
        font-weight: bold;
        color: #333;
      }

      .brand-subtitle {
        font-size: 14px;
        color: #666;
      }
    }
  }
}
</style>
