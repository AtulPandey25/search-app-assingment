<script setup>
   import SearchResult from "./SearchResult.vue"
   const props=defineProps({
    results:Array
})
</script>
<template>
    <div class="list">
    <SearchResult v-for="item in results" :key="item.id" :result="item"/>
    </div>
    
</template>

<style scoped>
    .list {
        display: grid;
        gap: 0.8rem;
        margin-top: 0.9rem;
    }

    .empty {
        margin-top: 1rem;
        padding: 1rem;
        text-align: center;
        color: var(--text-muted);
        border: 1px dashed rgba(22, 60, 108, 0.25);
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.48);
    }
</style>