import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`
    );
    setUserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-400 text-sm">No User Available</h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx} className="flex flex-col gap-2">
          <div className="h-48 w-48 overflow-hidden rounded-xl">
            <img
              className="h-full w-full object-cover"
              src={elem.download_url}
              alt=""
            />
          </div>
          <h2 className="text-sm font-semibold text-center">
            {elem.author}
          </h2>
        </div>
      );
    });
  }

  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center py-10">
      
      {/* GALLERY GRID */}
      <div className="grid grid-cols-4 gap-6">
        {printUserData}
      </div>

      {/* PAGINATION */}
      <div className="flex gap-4 items-center mt-10">
        <button
          className="bg-yellow-400 text-black px-5 py-2 rounded font-semibold disabled:opacity-50"
          onClick={() => index > 1 && setIndex(index - 1)}
          disabled={index === 1}
        >
          Prev
        </button>

        <span className="font-semibold">Page {index}</span>

        <button
          className="bg-yellow-400 text-black px-5 py-2 rounded font-semibold"
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
