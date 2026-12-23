import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'

function Layout() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt/>
    </div>
  )
}

export default Layout