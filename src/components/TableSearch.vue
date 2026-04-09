<template>
  <div>
    <el-form :model="formDatas">
      <el-row :gutter="24">
        <template v-for="item in formitemsAttr" :key="item.prop">
          <el-col v-bind="item.col">
            <el-form-item :label="item.label" :prop="item.prop">
              <component
                :is="item.type"
                :placeholder="item.placeholder"
                :options="item.options"
                v-model="formDatas[item.prop]"
              >
                <el-option
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                >
                </el-option>
              </component>
            </el-form-item>
          </el-col>
        </template>
      </el-row>
      <el-row>
        <el-button type="primary" @click="handleSearch(formDatas)"
          >搜索</el-button
        >
        <el-button @click="handleReset">重置</el-button>
      </el-row>
    </el-form>
  </div>
</template>

<script setup lang="js">
import { computed, reactive } from "vue";
import { getKnowledgeList } from "../api/login";
const formDatas = reactive({});
const handleSearch = (formdatas) => {
  getKnowledgeList(formdatas).then((res) => {
    console.log("搜索结果:", res);
  });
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
const formitemsAttr = computed(() => {
  const { formitems } = props;
  formitems.forEach((item) => {
    item.col = { xs: 24, sm: 12, md: 8, lg: 6 };
  });
  return formitems;
});
</script>

<style scoped></style>
