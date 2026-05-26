import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";
import { CiSaveDown1 } from "react-icons/ci";

const Body = () => {
  let [iteam, setIteam] = useState([
    { id: 1, label: "HTML & CSS", checked: true },
    { id: 2, label: "Java", checked: true },
    { id: 3, label: "React", checked: false },
  ]);

  let [newIteam, setNewIteam] = useState(""); //if new user added means store a data
  let [editIteam, SetEditIteam] = useState(false); //Edit is controll used
  let [currentid, setCurrentId] = useState(null);

  let handelcheck = (id) => {
    let newIteamsList = iteam.map((iteam) => {
      // map metho is used
      return iteam.id === id ? { ...iteam, checked: !iteam.checked } : iteam;
    });
    setIteam(newIteamsList);
  };

  let handleClickUpdate = (id) => {
    //save and add button changes
    let listiteams = iteam.find((iteam) => {
      //find method is used
      return iteam.id === id;
    });
    setNewIteam(listiteams.label);
    SetEditIteam(true);
    setCurrentId(id);
  };

  let handelDelete = (id) => {
    //delete button logic
    let deleteiteam = iteam
      .filter((iteam) => {
        //filter method is used
        return iteam.id !== id;
      })
      .map((iteam, index) => {
        return { ...iteam, id: index + 1 };
      });
    console.log(deleteiteam);

    setIteam(deleteiteam);
  };
  //this this add new data
  let handleSaveorAdd = () => {
    if (newIteam.trim() === "") {
      alert("Please Enter Data");
      return;
    }

    if (editIteam) {
      let changedIteam = iteam.map((iteam) => {
        return iteam.id === currentid ? { ...iteam, label: newIteam } : iteam;
      });
      setIteam(changedIteam);
      setCurrentId(null);
      SetEditIteam(false);
      setNewIteam("");
    } else {
      setIteam([
        ...iteam,
        { id: iteam.length + 1, label: newIteam, checked: false },
      ]);
      setNewIteam("");
    }
  };

  return (
    <main>
      <div>
        <input
          type="text"
          value={newIteam}
          placeholder="Add New Data"
          onChange={(e) => setNewIteam(e.target.value)}
        />
        <button onClick={handleSaveorAdd}>
          {" "}
          {editIteam ? <CiSaveDown1 /> : <IoIosAddCircle />}
        </button>
      </div>
      <ul>
        {iteam.map((iteam) => {
          //map function used to display UI all Items
          return (
            <li key={iteam.id}>
              <input
                type="checkbox"
                checked={iteam.checked}
                onChange={() => {
                  handelcheck(iteam.id);
                }}
              />
              <label>{iteam.label} </label>
              {/* this is edit button logic */}
              <FaEdit
                role="button"
                tabIndex={0}
                onClick={() => handleClickUpdate(iteam.id)}
              />
              {/* this is delete button */}
              <MdDelete
                role="button"
                tabIndex={0}
                onClick={() => {
                  handelDelete(iteam.id);
                }}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Body;
