import Cookies from "js-cookie";

function Profile() {
  const name = Cookies.get("name");
  const email = Cookies.get("email");
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-white">
      <form className="flex w-1/3 flex-col gap-4 rounded-2xl border bg-white p-6 text-black">
        <div className="mb-5 flex items-center justify-between text-2xl font-semibold">
          <h1>Profile</h1>
        </div>

        <input
          type="text"
          name="name"
          value={name}
          placeholder="Account Name"
          className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
          required
        />

        <input
          type="email"
          name="email"
          value={email}
          placeholder="Account Email"
          className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
          required
        />

        <input
          type="submit"
          value="Edit Profile"
          className="mt-7 cursor-pointer rounded-xl bg-[#404040] p-2 font-semibold text-white"
        />
      </form>
    </div>
  );
}
export default Profile;
