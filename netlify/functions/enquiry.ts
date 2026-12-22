// Netlify function: POST /api/enquiry
import { handleEnquiry } from '../../server/enquiry.js'

export default (request: Request) => handleEnquiry(request)
export const config = { path: '/api/enquiry' }
