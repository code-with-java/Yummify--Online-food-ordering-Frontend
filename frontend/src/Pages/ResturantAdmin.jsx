import axios from "axios";
import { useEffect, useState } from "react";

function ResturantAdmin() {
  const [resturant, setResturant] = useState([]);

  useEffect(() => {
    async function getResturants() {
      
        let Res = await axios.get("http://localhost:8080/api/resturant/list"); // ⚡ use backend port, not 3306
        setResturant(Res.data);
    }
    getResturants();
  }, []);

  async function handleform(e) {
    e.preventDefault();

    let data = {
      id: e.target[0].value,
      name: e.target[1].value,
      address: e.target[2].value,
      img: e.target[3].value,
      description: e.target[4].value,
    }

      let Res = await axios.post(
        "http://localhost:8080/api/resturant/add", data
      )

  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
        Restaurant Admin Panel
      </h1>

      {/* Form Section */}
      <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-lg mb-10">
        <form onSubmit={handleform} className="space-y-4">
          <div>
            <label htmlFor="id" className="block text-sm font-medium text-gray-700">
              Id
            </label>
            <input
              type="number"
              id="id"
              placeholder="Enter the id"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter the name"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <input
              type="text"
              id="address"
              placeholder="Enter the address"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="img" className="block text-sm font-medium text-gray-700">
              Image
            </label>
            <input
              type="text"
              id="img"
              placeholder="Enter the image URL"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <input
              type="text"
              id="description"
              placeholder="Enter the description"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-lg">
          <thead>
            <tr className="bg-indigo-600 text-white text-left">
              <th className="px-6 py-3">Id</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Address</th>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">Update</th>
              <th className="px-6 py-3">Delete</th>
              <th className="px-6 py-3">Dish Manage</th>
            </tr>
          </thead>
          <tbody>
            {resturant.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-3">{item.id}</td>
                <td className="px-6 py-3">{item.name}</td>
                <td className="px-6 py-3">{item.address}</td>
                <td className="px-6 py-3">{item.img}</td>
                <td className="px-6 py-3">{item.description}</td>
                <td className="px-6 py-3">
                  <button className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
                    Update
                  </button>
                </td>
                <td className="px-6 py-3">
                  <button className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600">
                    Delete
                  </button>
                </td>
                <td className="px-6 py-3">
                  <button className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600">
                    Dish Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResturantAdmin;
