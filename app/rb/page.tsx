'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function RBHome() {
  const router = useRouter()

  useEffect(() => {
    router.push('/rb/01-problem')
  }, [router])

  return null
}
