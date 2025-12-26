import React from 'react'
import './styles.css'

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? 'Payload'

export const metadata = {
  title: {
    template: `%s - ${APP_NAME}`,
    default: APP_NAME,
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="ja">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
