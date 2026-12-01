import SignFormMember from "../Components/SignFormMember";

function SignUpPage() {
  return (
    <div className="flex">
      <img src="SignImage1.png" alt="Sign In" className="h-screen w-1/2" />
      <div className="flex h-screen w-1/2 items-center justify-center bg-white">
        <SignFormMember mode={2} />
      </div>
    </div>
  );
}

export default SignUpPage;
