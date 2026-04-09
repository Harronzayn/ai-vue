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
import TableSearch from "../components/TableSearch.vue";

const handelSearch = (form) => {
  console.log(form);
};

const formitems = [
  {
    type: "el-input",
    label: "文章标题",
    prop: "title",
    placeholder: "请输入文章标题",
  },
  {
    type: "el-select",
    label: "文章分类",
    prop: "category",
    placeholder: "请选择文章分类",
    options: [
      { label: "分类1", value: "cat1" },
      { label: "分类2", value: "cat2" },
    ],
  },
];
</script>

<style scoped></style>
