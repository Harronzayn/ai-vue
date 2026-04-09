<template>
  <div>
    <PageHead title="知识文章">
      <template #buttons>
        <el-button type="primary">添加</el-button>
        <el-button type="primary">编辑</el-button>
      </template>
    </PageHead>

    <TableSearch :formitems="formitems" @search="handelSearch" />
  </div>
</template>

<script setup lang="js">
import { onMounted, reactive, ref } from "vue";
import TableSearch from "../components/TableSearch.vue";
import { getCategrory } from "../api/login";
const handelSearch = (form) => {
  console.log(form);
};
const categoryMap = reactive({});
const categories = ref([]);

onMounted(async () => {
  const res = await getCategrory();
  //console.log(res);
  categories.value = res.data.map((item) => {
    //初始化分类映射
    categoryMap[item.id] = item.categoryName;
    return { label: item.categoryName, value: item.id };
  });
  formitems[1].options = categories.value;
  console.log("formitems:", formitems);
});
const formitems = [
  {
    type: "el-input",
    label: "文章标题",
    prop: "title",
    placeholder: "请输入文章标题",
    col: { xs: 24, sm: 24, md: 24, lg: 6 },
  },
  {
    type: "el-select",
    label: "文章分类",
    prop: "category",
    placeholder: "请选择文章分类",
    col: { xs: 24, sm: 24, md: 8, lg: 6 },
  },
  {
    type: "el-select",
    label: "状态",
    prop: "status",
    placeholder: "请选择状态",
    col: { xs: 24, sm: 24, md: 8, lg: 6 },
    options: [
      { label: "全部", value: "" },
      { label: "草稿", value: "draft" },
      { label: "已发布", value: "published" },
      { label: "已下架", value: "unpublished" },
    ],
  },
];
</script>

<style scoped></style>
