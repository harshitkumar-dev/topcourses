import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";
import Card from "./components/Card";
import { apiUrl, filterData } from "./data";
import Spinner from "./components/Spinner";

const App = () => {
  const [courses, setCourses] = useState(null);
  const[loading , setLoading] = useState(true);
  const[category,setCategory]=useState(filterData[0].title);

  
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl);
        const output = await res.json();
        //save data into a variable
        // console.log(data);
        setCourses(output.data);
      } catch (error) {
        toast.error("Something  went wrong");
      }
      setLoading(false);
    }
   useEffect(()=>{
    fetchData();
   },[])

  return (
    <div className=" min-h-screen flex flex-col  bg-dark22">
      <div>
        
        <Navbar />
      </div>
      <div className=" bg-dark22">

      <div className="w-11/12 flex flex-wrap max-w-max space-x-4 mx-auto gap-y-4  py-4 justify-center">
        <Filter filterData={filterData} category={category} setCategory={setCategory} />
      </div>

      <div className="w-11/12 max-w-[1200px] min-h-[50vh] mx-auto flex flex-wrap justify-center items-center">
        {
          loading?(<Spinner/>):(<Cards courses={courses} category={category} />)
        }
      </div>
      </div>

    </div>
  );
};

export default App;
