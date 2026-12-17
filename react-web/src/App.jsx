import { lazy, Suspense, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Login from './pages/Login'
const Workspace = lazy(() => import('./layouts/Workspace'))

export default function App() {
  const [email, setEmail] = useState('')
  return (
    <BrowserRouter>
      {email ? (
        <Suspense fallback={<progress aria-label="Loading workspace" />}>
          <Workspace email={email} logout={() => setEmail('')} />
        </Suspense>
      ) : (
        <Login enter={setEmail} />
      )}
    </BrowserRouter>
  )
}
