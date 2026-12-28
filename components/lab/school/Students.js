import React, { useState } from "react";

import Modal from "react-modal";
import { AiFillCloseCircle } from "react-icons/ai";

// Fixed in 2026: the table shows every student when the page opens, the search works with
// any letter case, the Add Student form adds a row (demo only, nothing is saved), every
// field has its own label and id, the pop-up can be closed with the keyboard, react-modal
// knows the app element, and the form fits a phone.
if (typeof window !== "undefined") Modal.setAppElement("#__next");

const data = [
  { id: 1, name: "Student 1", fatherName: "Parent 1", address: "Sample City", class: "26", status: "Active", rollNo: "01" },
  { id: 2, name: "Student 2", fatherName: "Parent 2", address: "Sample City", class: "26", status: "Active", rollNo: "02" },
  { id: 3, name: "Student 3", fatherName: "Parent 3", address: "Sample City", class: "26", status: "Active", rollNo: "03" },
  { id: 5, name: "Student 4", fatherName: "Parent 4", address: "Sample City", class: "26", status: "Active", rollNo: "04" },
  { id: 6, name: "Student 5", fatherName: "Parent 5", address: "Sample City", class: "26", status: "Active", rollNo: "05" },
  { id: 7, name: "Student 6", fatherName: "Parent 6", address: "Sample City", class: "26", status: "Active", rollNo: "06" },
  { id: 8, name: "Student 7", fatherName: "Parent 7", address: "Sample City", class: "26", status: "Active", rollNo: "07" },
  { id: 9, name: "Student 8", fatherName: "Parent 8", address: "Sample City", class: "26", status: "Active", rollNo: "08" },
  { id: 10, name: "Student 9", fatherName: "Parent 9", address: "Sample City", class: "26", status: "Active", rollNo: "09" },
  { id: 11, name: "Student 10", fatherName: "Parent 10", address: "Sample City", class: "26", status: "Active", rollNo: "10" },
  { id: 12, name: "Student 11", fatherName: "Parent 11", address: "Sample City", class: "26", status: "Active", rollNo: "11" },
  { id: 13, name: "Student 12", fatherName: "Parent 12", address: "Sample City", class: "26", status: "Active", rollNo: "12" },
];

const fields = [
  { label: "Last ID:", type: "text" },
  { label: "ID", type: "text" },
  { label: "Family ID", type: "text" },
  { label: "Title", type: "text" },
  { label: "Student Name", type: "text" },
  { label: "Mother Name", type: "text" },
  { label: "Address", type: "text" },
  { label: "Province", type: "text" },
  { label: "City", type: "text" },
  { label: "Form B", type: "text" },
  { label: "Religion", type: "text" },
  { label: "Place of Birth", type: "text" },
  { label: "Date of Birth", type: "date" },
  { label: "(In Words)", type: "text" },
  { label: "Mobile No", type: "text" },
  { label: "Phone No", type: "text" },
  { label: "Email Address", type: "text" },
  { label: "Other", type: "text" },
  { label: "Father Name", type: "text" },
  { label: "Grdn Name", type: "text" },
  { label: "Occupation", type: "text" },
  { label: "Mobile", type: "text" },
  { label: "Designation", type: "text" },
  { label: "CNIC No", type: "text" },
  { label: "Class in which admitted", type: "text" },
  { label: "Previous Class", type: "text" },
  { label: "Current Class", type: "text" },
  { label: "Group", type: "text" },
  { label: "Leaves", type: "text" },
  { label: "Last School Attended", type: "text" },
  { label: "Adm No", type: "text" },
  { label: "Admission Date", type: "date" },
  { label: "Status", type: "text" },
  { label: "Leaving Date", type: "date" },
  { label: "Leaving Reason", type: "text" },
  { label: "Roll No", type: "text" },
  { label: "Adm Fee", type: "text" },
  { label: "Others", type: "text" },
  { label: "Arrears", type: "text" },
  { label: "Total", type: "text" },
  { label: "Received", type: "text" },
  { label: "Remaining", type: "text" },
  { label: "Rcpt Date", type: "date" },
  { label: "Upload Picture", type: "text" },
];
const columns = [[0, 12, "p-2"], [12, 24, ""], [24, 36, ""], [36, 44, ""]];

const Students = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [records, setRecords] = useState(data);
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");

  const query = search.trim().toLowerCase();
  const shown = records.filter(
    (row) =>
      row.name.toLowerCase().includes(query) ||
      row.rollNo.toLowerCase().includes(query)
  );

  const handleAddStudent = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (label) => String(form.get(label) || "").trim();
    const newStudent = {
      id: Math.max(...records.map((r) => r.id)) + 1,
      name: value("Student Name") || "New student",
      fatherName: value("Father Name"),
      address: value("Address"),
      class: value("Current Class"),
      status: value("Status"),
      rollNo: value("Roll No"),
    };
    setRecords([...records, newStudent]);
    setNote(`${newStudent.name} was added to the table. Demo only: nothing is saved.`);
    closeModal();
  };

  return (
    <section id="students" className="min-h-screen scroll-mt-40">
      <div className="container px-4 sm:px-16 mt-5 ">
       <div className="flex items-center justify-between gap-3">
         <div className="relative">
          <label htmlFor="floating" className="sr-only">Search for a student by name or roll number</label>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} id="floating" className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent   border-2 border-green-700 appearance-none   focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder="Search For Student"/>

        </div>
        <div className="sm:w-1/3 flex justify-end">
          <button
            type="button"
            onClick={openModal}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded whitespace-nowrap"
          >
            Add Student
          </button>
        </div>
       </div>
        <p className="mt-3 text-sm text-gray-700" role="status">{note}</p>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg my-5">
        <table cellPadding={0} className="w-full text-sm text-left  text-gray-800" >
          <thead className="text-lg  uppercase  bg-gray-300 text-gray-800">
            <tr className="">
              <th scope="col" className="px-6 py-3">Std.ID</th>
              <th scope="col" className="px-6 py-3">Student Name</th>
              <th scope="col" className="px-6 py-3">Father Name</th>
              <th scope="col" className="px-6 py-3">Address</th>
              <th scope="col" className="px-6 py-3">Class</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Roll No</th>
            </tr>
          </thead>
          <tbody className="relative p-2">
            {shown.map((item) => (
                <tr key={item.id} className="bg-white border-b  border-gray-700">
                  <td className="px-6 py-4 text-lg">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap  text-lg">{item.name}</td>
                  <td className="px-6 py-4 text-lg">{item.fatherName}</td>
                  <td className="px-6 py-4 text-lg">{item.address}</td>
                  <td className="px-6 py-4 text-lg">{item.class}</td>
                  <td className="px-6 py-4 text-lg">{item.status}</td>
                  <td className="px-6 py-4 text-lg">{item.rollNo}</td>
                </tr>
              ))}
            {shown.length === 0 && (
              <tr className="bg-white">
                <td colSpan={7} className="px-6 py-4 text-lg">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
        <Modal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          contentLabel="Add Student"
          className="z-[1002] absolute w-[90%] h-[75%] top-[20%] left-1/2 transform -translate-x-1/2 mt-9 p-5 bg-white rounded-lg shadow-lg overflow-auto"
        >
          <h2>Add Student</h2>
          <form onSubmit={handleAddStudent} className="flex flex-col items-start justify-start gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2 xl:gap-[8rem] p-5 mx-3 ">
              {columns.map(([from, to, extra]) => (
              <div key={from} className="flex flex-col gap-3 items-start justify-evenly ">
                {fields.slice(from, to).map((field, i) => {
                  const id = `student-field-${from + i}`;
                  return (
                  <div
                    className={`flex gap-3 items-start justify-evenly ${extra}`}
                    key={field.label}
                  >
                    <div className="relative">
                      <input
                        type={field.type}
                        id={id}
                        name={field.label}
                        className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent  border-0 border-b-2 border-green-600 appearance-none   focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        placeholder=" "
                      />
                      <label
                        htmlFor={id}
                        className="absolute text-sm text-green-600  duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0]  px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
                      >
                        {field.label}
                      </label>
                    </div>
                  </div>
                  );
                })}
              </div>
              ))}
            </div>
            <div className="px-5 mx-3 pb-2">
              <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Save Student
              </button>
              <p className="mt-2 text-sm text-gray-700">Demo only: the student is added to this page and is not saved.</p>
            </div>
          </form>
          <button type="button" aria-label="Close" onClick={closeModal} className="absolute top-[0] right-0 text-3xl text-white rounded-full bg-green-800 w-8 h-8 flex items-center justify-center hover:shadow-lg shadow-yellow-900 hover:scale-125 hover:border-2 border-yellow-400">
            <AiFillCloseCircle
              className="text-green-600"
              aria-hidden="true"
            />
          </button>
        </Modal>
      </div>
    </section>
  );
};

export default Students;
