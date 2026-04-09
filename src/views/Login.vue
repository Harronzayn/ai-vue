<template>
    <div class="container">
        <div class=" login-form">
            <div class="login-title">
                <div class="back">
                    <el-icon>
                        <Back />
                    </el-icon>
                    <span><router-link to="/back" style="text-decoration: none;">Back</router-link></span>
                </div>
            </div>

            <el-form :model="formdatas" label-width="80px" ref="ruleFormRef" :rules="rules">
                <el-form-item label="Username" label-position="top" prop="username">
                    <el-input v-model="formdatas.username"></el-input>
                </el-form-item>
                <el-form-item label="Password" label-position="top" prop="password">
                    <el-input v-model="formdatas.password" type="password"></el-input>
                </el-form-item>
            </el-form>

            <el-row style="margin-bottom: 20px;">
                <el-button type="primary" style="width: 100%;" @click="handleLogin">Login</el-button>
            </el-row>
            <el-row>
                <el-button type="primary" style="width: 100%;" @click="resetForm(ruleFormRef)">Reset</el-button>
            </el-row>
            <p style="margin-top: 10px; text-align: center;">
                Don't have an account? <router-link to="/auth/register">Register</router-link>
            </p>

        </div>
    </div>
</template>

<script setup lang="js">
import { Back } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import { login } from '../api/login';
import { useRouter } from 'vue-router';

const router = useRouter();
const formdatas = reactive(
    {
        username: '',
        password: ''
    }
)

const ruleFormRef = ref(null);
const resetForm = (formEl) => {
    if (!formEl) return
    formEl.resetFields()
}

const rules = reactive({
    username: [
        { required: true, message: 'Please input username', trigger: 'blur' }
    ],
    password: [
        { required: true, message: 'Please input password', trigger: 'blur' }
    ]
})
const handleLogin = async () => {

    if (!ruleFormRef.value) return

    ruleFormRef.value.validate((valid) => {
        if (valid) {
            console.log('submit!', formdatas);
            login(formdatas).then((res) => {
                console.log('返回数据', res);
                if (!res.data.token) {
                    return console.error('Login failed: No token received');
                }
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('userInfo', JSON.stringify(res.data.userInfo));
                console.log('Login successful, token stored');

                if (res.data.userInfo.userType === 2) {
                    router.push('/back');
                } else {
                    window.location.href = '/user';
                }
            });
        }
    });
}
</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background-color: #f0f2f5;
}

.login-title {
    width: 100%;
    padding: 20px 0px;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    .back {
        display: flex;
        align-items: center;
        cursor: pointer;

        span {
            margin-left: 5px;
            font-size: 16px;
            color: #333;
        }
    }
}

.login-form {
    width: 400px;
    margin: 0 auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>