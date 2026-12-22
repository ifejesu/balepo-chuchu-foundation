// Vercel function: POST /api/enquiry
import { handleEnquiry } from '../server/enquiry.js'

export const POST = (request: Request) => handleEnquiry(request)
