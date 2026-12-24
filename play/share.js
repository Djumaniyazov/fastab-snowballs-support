const share = document.querySelector('button')
const statusText = document.querySelector('output')
share.hidden = false
share.addEventListener('click',async () => {
  const url = document.querySelector('link[rel=canonical]').href
  const text = share.dataset.invite
  try {
    if (navigator.share) await navigator.share({title:'FASTAB Snowballs',text,url})
    else {
      await navigator.clipboard.writeText(text+' '+url)
      statusText.textContent = share.dataset.copied
    }
  } catch (e) {
    if (e.name !== 'AbortError') statusText.textContent = text+' '+url
  }
})
