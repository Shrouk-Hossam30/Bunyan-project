import { Outlet } from "react-router-dom";
function Users() {
  return (
    <section className="py-4">
      <Outlet />
      <h1 className="text-center">Users Page</h1>
    </section>
  );
}
export default Users;
