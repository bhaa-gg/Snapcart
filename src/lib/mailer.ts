import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
})

export const SendMail = async ({ to, html, subject }: SendMailProps) => {
  try {
    const info = await transporter.sendMail({
      from: `"SnapCart" <${process.env.EMAIL}>`,
      to: to,
      subject,
      html,
    })
    console.log('Message sent:', info.messageId)
  } catch (error) {
    console.log(error)
    throw error
  }
}

export type SendMailProps = {
  to: string
  html: string
  subject: string
}
