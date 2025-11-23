import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./components/Card"

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=100`
    );
    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">LOADING...</h3>
  );
  if (userData.length > 0) {
    printUserData = userData.map(function (ele, idx) {
      return (
        <div key={idx}>
          <Card ele ={ele}/>
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen p-4 text-white">
      <div className="flex h-[82%] flex-wrap gap-4 p-2">
        {printUserData}
      </div>
      <div className="flex justify-center items-center p-4 gap-6">
        <button
        style={{opacity : index <= 1 ? 0 : 1}} 
        className="bg-amber-400 text-sm cursor-pointer active:scale-90 text-black px-4 py-2 font-semibold"
        onClick={()=>{
          if (index > 1) {
            setIndex(index-1);
            setUserData([]);
          }
        }}
        >
          Prev
        </button>
        <button>
          <h4>Page {index}</h4>
        </button>
        <button 
        className="bg-amber-400 text-sm cursor-pointer active:scale-90 text-black px-4 py-2 font-semibold"
        onClick={()=>{
          setUserData([]);
          setIndex(index+1);
        }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
