import { Outlet } from 'react-router-dom'
import Container from './Container'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout() {
    return (
        <div className="min-h-screen">
            <Header />
            <div className="flex flex-row">
                <div className="basis-1/6"><Sidebar /></div>

                <main id="main-content" className="basis-5/6">
                    <Container>
                        <Outlet />
                    </Container>
                </main>
            </div>
        </div>
    )
}