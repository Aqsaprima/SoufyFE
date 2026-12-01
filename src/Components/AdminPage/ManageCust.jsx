import { useEffect, useState } from "react";
import AdminCustTable from "../../Elements/AdminElement/AdminCustTable";
import axiosInstance from "../../Api/axiosInstance";

function ManageCust() {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await axiosInstance.get("/api/accounts");
        setAccounts(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchAccounts();
  }, []);
  return (
    <div className="no-scrollbar h-screen w-4/5 overflow-scroll bg-gray-200 p-6 text-[#404040]">
      <h1 className="text-2xl font-bold">Manage Customer</h1>
      <div className="mt-6 min-h-20 w-full rounded-2xl bg-white p-5">
        <table className="w-full">
          <thead className="w-full bg-gray-200">
            <tr>
              <td className="w-1/12 py-3 pl-3 font-semibold">No</td>
              <td className="w-3/12 py-3 pl-3 font-semibold">Name</td>
              <td className="w-4/12 py-3 pl-3 font-semibold">Email</td>
              <td className="w-3/12 py-3 pl-3 font-semibold">Role</td>
              <td className="w-1/12 py-3 pl-3 font-semibold">Actions</td>
            </tr>
          </thead>
          <tbody>
            {accounts?.map((account, index) => (
              <AdminCustTable key={index} no={index + 1} data={account} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default ManageCust;
