import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { loginOutUser } from "../../api/api";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Home = () => {
  const [message, setMessage] = React.useState("");
  let user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [equipments, setEquipments] = React.useState([]);
  useEffect(() => {
    const fetchData = () => {
      axios.get("http://localhost:8000/equipment/all_equipments/")
        .then((response) => {
          console.log(response.data.all_equipments);
          console.log(response.status);
          setEquipments(response.data.all_equipments);
        })
        .catch((error) => {
          console.error("There was an error!", error);
        });
    };
    fetchData();
  }, []);
  const handleLogout = async () => {
    try {
      const response = await loginOutUser();
      console.log("User logged out successfully:", response);
      setMessage(response.message || "Logout successful!");
      localStorage.removeItem("user");
      setTimeout(() => {
        navigate("/login");
      }, 5000);
      user = null;
      // Handle successful logout (e.g., redirect to login page, show success message)
    } catch (error) {
      console.error("Error logging out user:", error);
      // Handle logout error (e.g., show error message)
    }
  };
  if (!user) {
    return (
      <div className="text-center mt-20">
        <h1>404</h1>
        <p>Please log in to access your profile.</p>
        <Link to="/login" className="text-blue-500 hover:underline">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <>
      <div>
        <p>Hello, {user.username || "Guest"}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Logout
        </button>
        {message && <p className=" text-green-500">{message}</p>}
      </div>
        <div className="text-center mt-20">
        <h1 className="text-3xl font-bold mb-4">Available Equipments</h1>
        <p>Still in development...</p>
        <div className="flex items-center justify-evenly flex-wrap">
            {equipments.map((equipment) => (
                <div key={equipment.id} className="h-fit w-80 p-4 m-4 border rounded shadow">
                    <h2 className="text-xl font-semibold mb-2">{equipment.name}</h2>
                    <p className="mb-2">{equipment.description}</p>
                    <p className="mb-2">Price: &#8377;{equipment.price}</p>
                    <p className="mb-2">Deposit: &#8377;{equipment.deposit}</p>
                    <p className="mb-2">Type: {equipment.type}</p>
                    <p className="mb-2">User: {equipment.user_posted}</p>
                </div>
            ))}
        </div>
        </div>

    </>
  );
};

export default Home;
