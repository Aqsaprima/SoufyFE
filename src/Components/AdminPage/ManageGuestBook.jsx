import { useEffect, useState } from "react";
import AdminCustTable from "../../Elements/AdminElement/AdminCustTable";
import axiosInstance from "../../Api/axiosInstance";
import AdminGuestBook from "../../Elements/AdminElement/AdminGuestBook";

function ManageGuestBook() {
  const [gBooks, setGBooks] = useState([]);

  useEffect(() => {
    const fetchGuestBook = async () => {
      try {
        const response = await axiosInstance.get("/api/guestbook");
        setGBooks(response.data.entries);
      } catch (error) {
        console.log(error);
      }
    };
    fetchGuestBook();
  }, []);
  return (
    <div className="no-scrollbar h-screen w-4/5 overflow-scroll bg-gray-200 p-6 text-[#404040]">
      <h1 className="text-2xl font-bold">Manage Guest Book</h1>
      <div className="mt-6 min-h-20 w-full rounded-2xl bg-white p-5">
        <table className="w-full">
          <thead className="w-full bg-gray-200">
            <tr>
              <td className="py-3 pl-3 font-semibold">No</td>
              <td className="py-3 pl-3 font-semibold">Name</td>
              <td className="py-3 pl-3 font-semibold">Email</td>
              <td className="py-3 pl-3 font-semibold">date</td>
            </tr>
          </thead>
          <tbody>
            {gBooks?.map((gBook, index) => (
              <AdminGuestBook key={index} no={index + 1} data={gBook} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default ManageGuestBook;
