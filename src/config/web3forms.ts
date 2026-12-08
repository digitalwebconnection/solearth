export const WEB3FORMS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ''
).trim()

export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit'

export const isWeb3FormsConfigured =
  Boolean(WEB3FORMS_KEY) && WEB3FORMS_KEY !== 'PASTE_KEY_HERE'

if (!isWeb3FormsConfigured) {
  console.error(
    '[Web3Forms] Missing or placeholder VITE_WEB3FORMS_ACCESS_KEY. Form submissions are disabled.'
  )
}
