<script setup>
import {ref} from 'vue';
import Search from './components/Search.vue';
import Loader from './components/Loader.vue';
import SearchList from './components/SearchList.vue';
import {searchApi} from './services/data.js'
const loading =ref(false)
const result =ref([])
const handleSearch=async (search)=>{
  if(!search){
    result.value=[]
    loading.value=false
    return 
  }
  loading.value=true
  const data = await searchApi(search);
  result.value=data
  loading.value=false
}

</script>

<template>
  <div class="container">
  <h1>Search App</h1>
  <Search   @search="handleSearch"/>
  <br>
  <Loader v-if="loading"/>
  <SearchList v-else :results="result"/>
  </div>
</template>
<style>
.container{
  padding:20px; 
  max-width:700px;
  margin:auto;

}
</style>

