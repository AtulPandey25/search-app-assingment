<script setup>
import {ref,watch} from "vue"
const search=ref("")
const emit=defineEmits(['search'])
watch(search,(data)=>{
    emit('search',data)
})
</script>
<template>
<input type="text" v-model='search'  placeholder="Search" class="search-bar"/>
</template>
<style>
.search-bar{
    width:100%;
    height:30px;
    border:2px solid black;
    border-radius:10px;
}
</style>
