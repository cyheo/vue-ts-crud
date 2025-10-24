<template>
    <div>
      <h2>📄 게시글 목록</h2>
      <button @click="$emit('create')">새 글 작성</button>
  
      <ul>
        <li 
          v-for="post in posts" 
          :key="post.id"
          @click="$emit('select', post.id)"
        >
          {{ post.title }}
        </li>
      </ul>
    </div>
  </template>
  
  <script setup lang="ts">
  import { defineProps } from 'vue'
  import type { Post } from '../api/posts'
  
  defineProps<{
    posts: Post[]
  }>()
  
  defineEmits<{
    (e: 'select', id: number): void
    (e: 'create'): void
  }>()
  </script>
  