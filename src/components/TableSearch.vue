<template>
  <div>
    <el-form :model="formDatas">
      <el-row :gutter="24">
        <template v-for="item in formitems" :key="item.prop">
          <el-form-item :label="item.label" :prop="item.prop">
            <component :is="item.type" :placeholder="item.placeholder" :options="item.options"
              v-model="formDatas[item.prop]" />
          </el-form-item>
        </template>
      </el-row>

      <el-button type="primary" @click="handleSearch(formDatas)">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
    </el-form>
  </div>
</template>

<script setup lang="js">
import { reactive } from "vue";
const formDatas = reactive({});
const handleSearch = (formdatas) => {
  console.log(formdatas);
};
const handleReset = () => {
  for (const key in formDatas) {
    formDatas[key] = "";
  }
};
const props = defineProps({
  formitems: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped></style>
