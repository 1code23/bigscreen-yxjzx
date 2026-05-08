const globalCount = ref(0)
export default function useTest() {
  const count = ref(0)
  onMounted(() => {
    console.log('useTest hooks', count)
  })

  onUnmounted(() => {
    console.log('useTest hooks 卸载', count)
  })
  const addCount = () => {
    count.value++
    globalCount.value++
  }
  return { count, addCount, globalCount }
}
