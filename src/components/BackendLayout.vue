<template>
  <div class="backend-layout">
    <el-container class="main-container">
      <el-aside :width="isCollapse ? '64px' : '200px'"><Sidebar /></el-aside>
      <el-container>
        <el-header><Navbar /></el-header>

        <el-main style="background-color: #f1f5f6">
          <router-view class="content-container" />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import Sidebar from "./Sidebar.vue";
import Navbar from "./Navbar.vue";
import { useAdminStore } from "@/stores/admin.js";
import { computed } from "vue";

const isCollapse = computed(() => useAdminStore().isCollapse);
</script>

<style lang="scss" scoped>
.backend-layout {
  height: 100vh;
  .main-container {
    height: 100%;
    .el-header {
      height: 74px;
    }
    .content-container {
      padding: 20px;
      background-color: #fff;
      min-height: calc(100% - 74px);
    }
  }
}
</style>
