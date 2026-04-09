<template>
  <div class="navbar">
    <div class="flex-box">
      <el-button @click="handleCollapse">
        <el-icon><Expand /></el-icon>
      </el-button>
      <p class="page-title">页面标题</p>
    </div>
    <div class="flex-box">
      <el-dropdown @command="handleCommand">
        <div class="flex-box">
          <el-avatar :size="32" src="@/assets/hero.png" />
          <span style="margin-left: 8px">用户名</span>
          <el-icon style="margin-left: 4px"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item command="settings">设置</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="js">
import { useAdminStore } from "@/stores/admin.js";

const handleCommand = (command) => {};
const handleCollapse = () => {
  useAdminStore().toggleCollapse();
};
</script>

<style lang="scss" scoped>
.navbar {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  height: 100%;
  border-bottom: 1px solid #ebeef5;
  .flex-box {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-title {
    font-size: 26px;
    font-weight: bold;
    color: #333;
    margin-left: 20px;
  }
}
</style>
