# AI心理咨询系统

## 1.搭建项目环境

安装项目依赖:element-plus,router等

## 2.项目整体布局

1. 使用layout组件布局
2. 引入基础路由:/back 以及子路由 /back/dashboard;/auth及其子路由/auth/login

```引入图片,防止打包后图片路径不对
const iconUrl = new URL("../assets/hero.png", import.meta.url).href;
```

## 3.axios封装



## 4.配置代理跨域 vite.config.js

```javascript
server: {
    proxy: {
      "/api": {
        target: "http://159.75.169.224:1235",
        changeOrigin: true,
      },
    },
  },
```

## 5.响应式布局

````vue	
<el-row gutter='24'>
<el-col :xs="8" :sm="6" :md="4" :lg="3" :xl="1">
</el-col>
</el-row>
````

