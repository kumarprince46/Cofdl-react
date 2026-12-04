import { toast } from 'react-toastify'
import { getErrorMessage } from 'api/apiClient'

export const successToast = (message) => toast.success(message)
export const errorToast = (error) => toast.error(typeof error === 'string' ? error : getErrorMessage(error))
