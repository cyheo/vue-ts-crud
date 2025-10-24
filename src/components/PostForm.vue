<template>
    <div>
      <h3>{{ post?.id ? '게시글 수정' : '새 게시글 작성' }}</h3>
  
      <form @submit.prevent="submitForm">
        <input v-model="form.title" placeholder="제목" required />
        <textarea v-model="form.body" placeholder="내용" required></textarea>
        <button type="submit">저장</button>
        <button type="button" @click="$emit('cancel')">취소</button>
      </form>
    </div>
  </template>
  
  <script setup lang="ts">
  import { reactive, watch } from 'vue'
  import type { Post } from '../api/posts'
  
  const props = defineProps<{ post: Post | null }>()
  const emit = defineEmits<{ (e: 'save', data: Post): void; (e: 'cancel'): void }>()
  
  const form = reactive<Post>({
    title: '',
    body: '',
  })
  
  watch(
    () => props.post,
    (val) => {
      if (val) Object.assign(form, val)
      else Object.assign(form, { title: '', body: '' })
    },
    { immediate: true }
  )
  
  function submitForm() {
    emit('save', { ...form })
  }
  </script>
  