<script setup>
import {ref} from "vue"
const props = defineProps({result:Object})
const expand=ref(false)
const toggle=()=>{
    expand.value=!expand.value
}
</script>
<template>
    <div class="searched-result" @click="toggle">
        <h3 class="result-title">{{`${result.id+1} ${result.title}`}}</h3>
        <p class="result-snippet">{{result.snippet}}</p>
    
    <transition name="fade" >
        <p v-if="expand" class="result-description">{{result.description}}</p>
    </transition>
    </div>
</template>

<style scoped>
.searched-result {
    border: 1px solid rgba(24, 63, 112, 0.16);
    border-radius: 14px;
    padding: 0.9rem 1rem;
    background: rgba(255, 255, 255, 0.9);
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.searched-result:hover {
    transform: translateY(-1px);
    border-color: rgba(0, 109, 119, 0.35);
    box-shadow: 0 8px 20px rgba(31, 65, 110, 0.12);
}

.result-title {
    margin: 0;
    font-size: 1.05rem;
}

.result-snippet {
    margin: 0.35rem 0 0;
    color: var(--text-muted);
    font-size: 0.95rem;
}

.result-description {
    margin: 0.7rem 0 0;
    padding-top: 0.7rem;
    border-top: 1px solid rgba(24, 63, 112, 0.12);
    line-height: 1.45;
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(-4px);
}
</style>
