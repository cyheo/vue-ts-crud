<template>
    <div>
      <PostList
        v-if="view === 'list'"
        :posts="posts"
        @select="selectPost"
        @create="startCreate"
      />
      <PostDetail
        v-else-if="view === 'detail'"
        :post="selectedPost"
        @edit="startEdit"
        @delete="deletePost"
      />
      <PostForm
        v-else-if="view === 'form'"
        :post="editingPost"
        @save="savePost"
        @cancel="backToList"
      />
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { getPosts, getPost, createPost, updatePost, deletePost, type Post } from '../api/posts'
  import PostList from '../components/PostList.vue'
  import PostDetail from '../components/PostDetail.vue'
  import PostForm from '../components/PostForm.vue'
  
  const posts = ref<Post[]>([])
  const selectedPost = ref<Post | null>(null)
  const editingPost = ref<Post | null>(null)
  const view = ref<'list' | 'detail' | 'form'>('list')
  
  onMounted(async () => {
    const { data } = await getPosts()
    posts.value = data.slice(0, 5)
  })
  
  async function selectPost(id: number) {
    const { data } = await getPost(id)
    selectedPost.value = data
    view.value = 'detail'
  }
  
  function startCreate() {
    editingPost.value = null
    view.value = 'form'
  }
  
  function startEdit(post: Post) {
    editingPost.value = post
    view.value = 'form'
  }
  
  async function savePost(data: Post) {
    if (data.id) await updatePost(data.id, data)
    else await createPost({ ...data, userId: 1 })
    view.value = 'list'
    const res = await getPosts()
    posts.value = res.data.slice(0, 5)
  }
  
  async function deletePost(id: number) {
    await deletePost(id)
    const res = await getPosts()
    posts.value = res.data.slice(0, 5)
    view.value = 'list'
  }
  
  function backToList() {
    view.value = 'list'
  }
  </script>
  