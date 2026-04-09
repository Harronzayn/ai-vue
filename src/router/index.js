import { createRouter, createWebHistory } from "vue-router";
import BackendLayout from "@/components/BackendLayout.vue";
const backendRoutes = [
  {
    path: "/back",
    name: "backendhome",
    component: BackendLayout,
    children: [
      {
        path: "dashboard",
        meta: { title: "信息展示", icon: "PieChart" },
        component: () => import("@/views/Dashboard.vue"),
      },
      {
        path: "knowledge",
        meta: { title: "知识文章", icon: "ChatLineSquare" },
        component: () => import("@/views/Knowledge.vue"),
      },
      {
        path: "consultations",
        meta: { title: "咨询记录", icon: "Message" },
        component: () => import("@/views/Consultation.vue"),
      },
      {
        path: "emotional",
        meta: { title: "情感记录", icon: "Message" },
        component: () => import("@/views/Emotional.vue"),
      },
    ],
  },
  {
    path: "/auth",
    component: () => import("@/components/AuthLayout.vue"),
    children: [
      {
        path: "login",
        meta: { title: "登录", icon: "User" },
        component: () => import("@/views/Login.vue"),
      },
      {
        path: "register",
        meta: { title: "注册", icon: "User" },
        component: () => import("@/views/Register.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: backendRoutes,
});

export default router;
