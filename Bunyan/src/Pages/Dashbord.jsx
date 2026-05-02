import Navbar from "../components/Dashboard/Navbar/Navbar";
import Sidebare from "../components/Dashboard/Sidebar/Sidebare"
import Footer from "../components/Dashboard/Footer/Footer";
function Dashboard () {
    return (
        <>
        <Navbar adminName="shrouk"/>
        <div className="d-flex">
            <Sidebare />
<main className="flex-grow-1 p-4">
    Test Main componant
</main>
        </div>
        <Footer/>
        </>
    );
}
export default Dashboard ;