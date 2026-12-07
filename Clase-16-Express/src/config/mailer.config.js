import nodemailer from 'nodemailer'
import ENVIRONMENT from './environment.config.js'

const mailerTransport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        pass: ENVIRONMENT.GMAIL_PASSWORD,
        user: ENVIRONMENT.GMAIL_USERNAME
    }
})
console.log(ENVIRONMENT)
export default mailerTransport