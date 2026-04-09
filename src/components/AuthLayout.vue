<template>
    <div class="auth-layout">

        <div class="left-side">
            <div class="content">
                <div class="header">
                    <h1>心里ai助手</h1>
                </div>

                <div class="text">
                    <p>心里ai助手是一款基于人工智能技术的心理健康辅助工具，旨在帮助用户更好地理解和管理自己的情绪和心理状态。
                    </p>
                </div>

                <div class="robot">
                    <el-image :src="iconUrl"></el-image>
                </div>
            </div>
        </div>

        <div class="right-side">
            <router-view />
        </div>
    </div>
</template>

<script setup lang="js">
const iconUrl = new URL('@/assets/hero.png', import.meta.url).href
</script>

<style lang="scss" scoped>
.auth-layout {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;

    .right-side {
        width: 100%;
        height: 100%;
        background-color: #2ea2c2;
    }

    .left-side {
        width: 100%;
        height: 100%;
        background-color: #548c7d;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        font-weight: bold;
        color: #f8f8f8;

        .content {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
    }
}
</style>