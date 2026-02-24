import '../style.css'
import {Link} from 'react-router-dom'
function Home() {
    return (
        <>
            <div>
                Home Page
                <Link to="/">Home</Link>
                <Link to="/ThisPageDoesentExist">404</Link>
            </div>
        </>
    )
}

export default Home
