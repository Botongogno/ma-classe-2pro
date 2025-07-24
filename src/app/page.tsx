
import { redirect } from 'next/navigation'

export default function Home() {
  // Redirect to login page instead of dashboard for unauthenticated users
  redirect('/login')
}
