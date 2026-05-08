const key = 'chat_conversation_id'

const getConversationId = () => {
  return localStorage.getItem(key)
}

const setConversationId = (id: string) => {
  localStorage.setItem(key, id)
}

const removeConversationId = () => {
  localStorage.removeItem(key)
}

export { getConversationId, setConversationId, removeConversationId }
