import { NavLink, Outlet, useParams } from "react-router-dom";

function User() {
    const params = useParams();
  return (
    <div className="flex flex-col gap-5 items-center">
      <h1 className="text-2xl">User ID: {params.id}</h1>
      <div className="flex gap-5">
        <NavLink className="text:center text-black p-1 m-2 cursor-pointer" to="profile">Profile</NavLink>
        <NavLink className="text:center text-black p-1 m-2 cursor-pointer" to="settings">Settings</NavLink>
      </div>
      <Outlet />
    </div>
  );
}

export default User;