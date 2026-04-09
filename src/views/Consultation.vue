<template>
  <div>
    <PageHead title="咨询记录" />
  </div>
</template>

<script setup lang="js">
const formitems = [
  {
    label: "咨询人",
    prop: "name",
    type: "input",
    placeholder: "请输入咨询人姓名",
  },
  {
    label: "咨询内容",
    prop: "content",
    type: "input",
    placeholder: "请输入咨询内容",
  },
];
</script>

<style scoped></style>
