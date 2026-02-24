import '../style.css'
import {Link} from "react-router-dom";
export default function NotFound() {
    return (
        <>
        <div>404 Page not found</div>
        <Link to="/">Home</Link>
        </>
    );
}