function AdminGuestBook({ no, data }) {
  console.log(data);
  return (
    <tr>
      <td className="py-3 pl-3">{no}</td>
      <td className="py-3 pl-3">{data?.idAccount?.name}</td>
      <td className="py-3 pl-3">{data?.idAccount?.email}</td>
      <td className="py-3 pl-3">
        {data?.day + "-" + data?.month + "-" + data?.year}
      </td>
    </tr>
  );
}
export default AdminGuestBook;
