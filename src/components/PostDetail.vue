<template>
    <div v-if="post">
      <h3>{{ post.title }}</h3>
      <p>{{ post.body }}</p>
      <button @click="$emit('edit', post)">수정</button>
      <button @click="$emit('delete', post.id!)">삭제</button>
    </div>
  </template>
  
  <script setup lang="ts">
  import type { Post } from '../api/posts'
  
  defineProps<{ post: Post | null }>()
  defineEmits<{
    (e: 'edit', post: Post): void
    (e: 'delete', id: number): void
  }>()
  </script>
  